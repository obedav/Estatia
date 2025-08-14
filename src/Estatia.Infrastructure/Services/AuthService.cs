using BCrypt.Net;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Estatia.Application.Interfaces;
using Estatia.Application.DTOs;
using Estatia.Application.Responses;
using Estatia.Domain.Entities;
using Microsoft.Extensions.Caching.Distributed;

namespace Estatia.Infrastructure.Services
{
    public class AuthService : IAuthService
    {
        private readonly IConfiguration _configuration;
        private readonly IDistributedCache _cache;

        public AuthService(IConfiguration configuration, IDistributedCache cache)
        {
            _configuration = configuration;
            _cache = cache;
        }

        public async Task<ApiResponse<AuthResponse>> LoginAsync(LoginRequest request)
        {
            try
            {
                var user = await GetUserByUsernameAsync(request.Username);

                if (user == null || !VerifyPassword(request.Password, user.PasswordHash))
                {
                    return ApiResponse<AuthResponse>.ErrorResult("Invalid credentials");
                }

                if (!user.IsActive)
                {
                    return ApiResponse<AuthResponse>.ErrorResult("Account is disabled");
                }

                var authResponse = GenerateAuthResponse(user);
                return ApiResponse<AuthResponse>.SuccessResult(authResponse, "Login successful");
            }
            catch (Exception ex)
            {
                return ApiResponse<AuthResponse>.ErrorResult($"Login failed: {ex.Message}");
            }
        }

        public async Task<ApiResponse<AuthResponse>> RegisterAsync(RegisterRequest request)
        {
            try
            {
                // Check if user already exists
                var existingUser = await GetUserByUsernameAsync(request.Username);
                if (existingUser != null)
                {
                    return ApiResponse<AuthResponse>.ErrorResult("Username already exists");
                }

                // Check if email already exists
                var existingEmail = await GetUserByEmailAsync(request.Email);
                if (existingEmail != null)
                {
                    return ApiResponse<AuthResponse>.ErrorResult("Email already exists");
                }

                // Create new user
                var user = new User
                {
                    Id = new Random().Next(1000, 9999), // TODO: Use proper ID generation
                    Username = request.Username,
                    Email = request.Email,
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                    FirstName = request.FirstName ?? string.Empty,
                    LastName = request.LastName ?? string.Empty,
                    PhoneNumber = request.PhoneNumber ?? string.Empty,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow
                };

                // TODO: Save user to database

                var authResponse = GenerateAuthResponse(user);
                return ApiResponse<AuthResponse>.SuccessResult(authResponse, "Registration successful");
            }
            catch (Exception ex)
            {
                return ApiResponse<AuthResponse>.ErrorResult($"Registration failed: {ex.Message}");
            }
        }

        public async Task<ApiResponse<object>> LogoutAsync(string token)
        {
            try
            {
                // Add token to blacklist in Redis cache
                var cacheKey = $"blacklisted_token:{token}";
                var options = new DistributedCacheEntryOptions
                {
                    AbsoluteExpirationRelativeToNow = TimeSpan.FromHours(24)
                };

                await _cache.SetStringAsync(cacheKey, "true", options);
                return ApiResponse<object>.SuccessResult(new { }, "Logout successful");
            }
            catch (Exception ex)
            {
                return ApiResponse<object>.ErrorResult($"Logout failed: {ex.Message}");
            }
        }

        public async Task<ApiResponse<AuthResponse>> RefreshTokenAsync(string token)
        {
            try
            {
                var tokenHandler = new JwtSecurityTokenHandler();
                var key = Encoding.ASCII.GetBytes(_configuration["JwtSettings:SecretKey"] ?? "your-secret-key");

                var principal = tokenHandler.ValidateToken(token, new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(key),
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    ValidateLifetime = false, // Don't validate expiry for refresh
                    ClockSkew = TimeSpan.Zero
                }, out SecurityToken validatedToken);

                var userId = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                var username = principal.FindFirst(ClaimTypes.Name)?.Value;
                var email = principal.FindFirst(ClaimTypes.Email)?.Value;

                if (string.IsNullOrEmpty(userId) || string.IsNullOrEmpty(username) || string.IsNullOrEmpty(email))
                {
                    return ApiResponse<AuthResponse>.ErrorResult("Invalid token claims");
                }

                // Get user from database to ensure they still exist and are active
                var user = await GetUserByUsernameAsync(username);
                if (user == null || !user.IsActive)
                {
                    return ApiResponse<AuthResponse>.ErrorResult("User not found or inactive");
                }

                var authResponse = GenerateAuthResponse(user);
                return ApiResponse<AuthResponse>.SuccessResult(authResponse, "Token refreshed successfully");
            }
            catch (Exception ex)
            {
                return ApiResponse<AuthResponse>.ErrorResult($"Token refresh failed: {ex.Message}");
            }
        }

        public async Task<bool> ValidateTokenAsync(string token)
        {
            try
            {
                // Check if token is blacklisted
                var cacheKey = $"blacklisted_token:{token}";
                var blacklisted = await _cache.GetStringAsync(cacheKey);

                if (!string.IsNullOrEmpty(blacklisted))
                {
                    return false;
                }

                // Validate JWT token
                var tokenHandler = new JwtSecurityTokenHandler();
                var key = Encoding.ASCII.GetBytes(_configuration["JwtSettings:SecretKey"] ?? "your-secret-key");

                tokenHandler.ValidateToken(token, new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(key),
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    ClockSkew = TimeSpan.Zero
                }, out SecurityToken validatedToken);

                return true;
            }
            catch
            {
                return false;
            }
        }

        private AuthResponse GenerateAuthResponse(User user)
        {
            var token = GenerateJwtToken(user);
            var refreshToken = GenerateRefreshToken();

            return new AuthResponse
            {
                Token = token,
                RefreshToken = refreshToken,
                ExpiresAt = DateTime.UtcNow.AddHours(24),
                User = new UserInfo
                {
                    Id = user.Id,
                    Username = user.Username,
                    Email = user.Email,
                    FirstName = user.FirstName ?? string.Empty,
                    LastName = user.LastName ?? string.Empty
                }
            };
        }

        private string GenerateJwtToken(User user)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_configuration["JwtSettings:SecretKey"] ?? "your-secret-key");

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                    new Claim(ClaimTypes.Name, user.Username),
                    new Claim(ClaimTypes.Email, user.Email)
                }),
                Expires = DateTime.UtcNow.AddHours(24),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key),
                    SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        private string GenerateRefreshToken()
        {
            return Guid.NewGuid().ToString();
        }

        private bool VerifyPassword(string password, string hash)
        {
            return BCrypt.Net.BCrypt.Verify(password, hash);
        }

        private async Task<User?> GetUserByUsernameAsync(string username)
        {
            // TODO: Replace with actual repository call
            await Task.Delay(1);

            if (username == "admin")
            {
                return new User
                {
                    Id = 1,
                    Username = "admin",
                    Email = "admin@estatia.com",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                    FirstName = "Admin",
                    LastName = "User",
                    IsActive = true
                };
            }

            return null;
        }

        private async Task<User?> GetUserByEmailAsync(string email)
        {
            // TODO: Replace with actual repository call
            await Task.Delay(1);

            if (email == "admin@estatia.com")
            {
                return new User
                {
                    Id = 1,
                    Username = "admin",
                    Email = "admin@estatia.com",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                    FirstName = "Admin",
                    LastName = "User",
                    IsActive = true
                };
            }

            return null;
        }
    }
}
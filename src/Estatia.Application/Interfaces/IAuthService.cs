using Estatia.Application.DTOs;
using Estatia.Application.Responses; 

namespace Estatia.Application.Interfaces
{
    public interface IAuthService
    {
        Task<ApiResponse<AuthResponse>> LoginAsync(LoginRequest request);
        Task<ApiResponse<AuthResponse>> RegisterAsync(RegisterRequest request);
        Task<ApiResponse<object>> LogoutAsync(string token);
        Task<ApiResponse<AuthResponse>> RefreshTokenAsync(string token);
        Task<bool> ValidateTokenAsync(string token);
    }
}
using Estatia.Application.DTOs;
using Estatia.Application.Interfaces;
using Estatia.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Estatia.Infrastructure.Services
{
    public class PropertyService : IPropertyService
    {
        private readonly ApplicationDbContext _context;
        private readonly ILogger<PropertyService> _logger;

        public PropertyService(ApplicationDbContext context, ILogger<PropertyService> logger)
        {
            _context = context;
            _logger = logger;
        }

        // Interface method: GetPropertyAsync(int id)
        public async Task<PropertyResponse> GetPropertyAsync(int id)
        {
            var property = await _context.Properties
                .Where(p => p.Id == id && p.IsActive)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .FirstOrDefaultAsync();

            if (property == null)
                throw new ArgumentException($"Property with ID {id} not found");

            return property;
        }

        // Interface method: GetPropertiesAsync() - returns all properties
        public async Task<IEnumerable<PropertyResponse>> GetPropertiesAsync()
        {
            return await _context.Properties
                .Where(p => p.IsActive)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        // Interface method: CreatePropertyAsync(PropertyUploadRequest request)
        public async Task<PropertyResponse> CreatePropertyAsync(PropertyUploadRequest request)
        {
            var property = new Domain.Entities.Property
            {
                Title = request.Title,
                Description = request.Description,
                Price = request.Price,
                PropertyType = request.PropertyType,
                Bedrooms = request.Bedrooms,
                Bathrooms = request.Bathrooms,
                SquareFootage = (int)request.SquareFootage,
                Address = request.Address,
                City = request.City,
                State = request.State,
                ZipCode = request.ZipCode,
                IsActive = true,
                IsFeatured = false,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Properties.Add(property);
            await _context.SaveChangesAsync();

            return new PropertyResponse
            {
                Id = property.Id,
                Title = property.Title,
                Description = property.Description,
                Price = property.Price,
                PropertyType = property.PropertyType,
                Bedrooms = property.Bedrooms,
                Bathrooms = property.Bathrooms,
                SquareFootage = property.SquareFootage,
                Address = property.Address,
                City = property.City,
                State = property.State,
                ZipCode = property.ZipCode,
                IsActive = property.IsActive,
                IsFeatured = property.IsFeatured,
                Features = new List<string>(),
                Images = new List<string>(),
                CreatedAt = property.CreatedAt,
                UpdatedAt = property.UpdatedAt
            };
        }

        // Interface method: UpdatePropertyAsync(int id, PropertyUploadRequest request)
        public async Task<PropertyResponse> UpdatePropertyAsync(int id, PropertyUploadRequest request)
        {
            var property = await _context.Properties.FirstOrDefaultAsync(p => p.Id == id);
            if (property == null)
                throw new ArgumentException($"Property with ID {id} not found");

            property.Title = request.Title;
            property.Description = request.Description;
            property.Price = request.Price;
            property.PropertyType = request.PropertyType;
            property.Bedrooms = request.Bedrooms;
            property.Bathrooms = request.Bathrooms;
            property.SquareFootage = (int)request.SquareFootage;
            property.Address = request.Address;
            property.City = request.City;
            property.State = request.State;
            property.ZipCode = request.ZipCode;
            property.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return new PropertyResponse
            {
                Id = property.Id,
                Title = property.Title,
                Description = property.Description,
                Price = property.Price,
                PropertyType = property.PropertyType,
                Bedrooms = property.Bedrooms,
                Bathrooms = property.Bathrooms,
                SquareFootage = property.SquareFootage,
                Address = property.Address,
                City = property.City,
                State = property.State,
                ZipCode = property.ZipCode,
                IsActive = property.IsActive,
                IsFeatured = property.IsFeatured,
                Features = new List<string>(),
                Images = new List<string>(),
                CreatedAt = property.CreatedAt,
                UpdatedAt = property.UpdatedAt
            };
        }

        public async Task<bool> DeletePropertyAsync(int id)
        {
            var property = await _context.Properties.FirstOrDefaultAsync(p => p.Id == id);
            if (property == null) return false;

            property.IsActive = false;
            property.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<PropertyStatsResponse> GetPropertyStatsAsync()
        {
            var totalProperties = await _context.Properties.Where(p => p.IsActive).CountAsync();
            var featuredProperties = await _context.Properties.Where(p => p.IsActive && p.IsFeatured).CountAsync();
            var averagePrice = await _context.Properties.Where(p => p.IsActive).AverageAsync(p => (decimal?)p.Price) ?? 0;

            var mostPopularType = await _context.Properties
                .Where(p => p.IsActive)
                .GroupBy(p => p.PropertyType)
                .OrderByDescending(g => g.Count())
                .Select(g => g.Key)
                .FirstOrDefaultAsync() ?? "";

            var mostPopularCity = await _context.Properties
                .Where(p => p.IsActive)
                .GroupBy(p => p.City)
                .OrderByDescending(g => g.Count())
                .Select(g => g.Key)
                .FirstOrDefaultAsync() ?? "";

            var thirtyDaysAgo = DateTime.UtcNow.AddDays(-30);
            var propertiesThisMonth = await _context.Properties
                .Where(p => p.IsActive && p.CreatedAt >= thirtyDaysAgo)
                .CountAsync();

            // Calculate growth percentage
            var priceGrowthPercentage = await GetPropertiesGrowthPercentageAsync();

            return new PropertyStatsResponse
            {
                TotalProperties = totalProperties,
                ActiveProperties = totalProperties,
                FeaturedProperties = featuredProperties,
                AveragePrice = Math.Round(averagePrice, 2),
                MostPopularPropertyType = mostPopularType,
                MostPopularCity = mostPopularCity,
                PropertiesAddedThisMonth = propertiesThisMonth,
                PriceGrowthPercentage = priceGrowthPercentage
            };
        }

        public async Task<IEnumerable<PropertyResponse>> SearchPropertiesAsync(PropertySearchCriteria criteria)
        {
            var query = _context.Properties.Where(p => p.IsActive);

            if (!string.IsNullOrEmpty(criteria.SearchTerm))
            {
                query = query.Where(p =>
                    p.Title.Contains(criteria.SearchTerm) ||
                    p.Description.Contains(criteria.SearchTerm) ||
                    p.Address.Contains(criteria.SearchTerm) ||
                    p.City.Contains(criteria.SearchTerm));
            }

            if (criteria.MinPrice.HasValue)
                query = query.Where(p => p.Price >= criteria.MinPrice.Value);

            if (criteria.MaxPrice.HasValue)
                query = query.Where(p => p.Price <= criteria.MaxPrice.Value);

            if (!string.IsNullOrEmpty(criteria.PropertyType))
                query = query.Where(p => p.PropertyType == criteria.PropertyType);

            return await query
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<List<PropertyResponse>> GetFeaturedPropertiesAsync(int count)
        {
            return await _context.Properties
                .Where(p => p.IsActive && p.IsFeatured)
                .OrderByDescending(p => p.CreatedAt)
                .Take(count)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<List<PropertyResponse>> GetPropertiesByLocationAsync(string location, int count)
        {
            return await _context.Properties
                .Where(p => p.IsActive && (p.City.Contains(location) || p.State.Contains(location) || p.Address.Contains(location)))
                .OrderByDescending(p => p.CreatedAt)
                .Take(count)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<List<PropertyResponse>> GetPropertiesByPriceRangeAsync(decimal? minPrice, decimal? maxPrice, int count)
        {
            var query = _context.Properties.Where(p => p.IsActive);

            if (minPrice.HasValue)
                query = query.Where(p => p.Price >= minPrice.Value);

            if (maxPrice.HasValue)
                query = query.Where(p => p.Price <= maxPrice.Value);

            return await query
                .OrderByDescending(p => p.CreatedAt)
                .Take(count)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<List<PropertyResponse>> GetPropertiesByTypeAsync(string propertyType, int count)
        {
            return await _context.Properties
                .Where(p => p.IsActive && p.PropertyType == propertyType)
                .OrderByDescending(p => p.CreatedAt)
                .Take(count)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<List<PropertyResponse>> GetRecentPropertiesAsync(int count)
        {
            return await _context.Properties
                .Where(p => p.IsActive)
                .OrderByDescending(p => p.CreatedAt)
                .Take(count)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        
        public async Task<List<PropertyResponse>> GetPropertiesByAgentAsync(string agentId)
        {
            return await _context.Properties
                .Where(p => p.IsActive && p.UserId == agentId) // Assuming UserId represents the agent
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt, // Corrected from 'property.CreatedAt' to 'p.CreatedAt'
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<PropertyResponse?> GetRandomPropertyAsync()
        {
            var count = await _context.Properties.Where(p => p.IsActive).CountAsync();
            if (count == 0) return null;

            var random = new Random();
            var randomIndex = random.Next(0, count);

            return await _context.Properties
                .Where(p => p.IsActive)
                .Skip(randomIndex)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .FirstOrDefaultAsync();
        }

        public async Task<List<PropertyResponse>> GetSimilarPropertiesAsync(int propertyId, int count)
        {
            var sourceProperty = await _context.Properties.FirstOrDefaultAsync(p => p.Id == propertyId);
            if (sourceProperty == null) return new List<PropertyResponse>();

            return await _context.Properties
                .Where(p => p.IsActive && p.Id != propertyId &&
                           p.PropertyType == sourceProperty.PropertyType &&
                           Math.Abs(p.Price - sourceProperty.Price) <= sourceProperty.Price * 0.3m)
                .OrderBy(p => Math.Abs(p.Price - sourceProperty.Price))
                .Take(count)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<bool> ToggleFeaturedStatusAsync(int propertyId)
        {
            var property = await _context.Properties.FirstOrDefaultAsync(p => p.Id == propertyId);
            if (property == null) return false;

            property.IsFeatured = !property.IsFeatured;
            property.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ToggleActiveStatusAsync(int propertyId)
        {
            var property = await _context.Properties.FirstOrDefaultAsync(p => p.Id == propertyId);
            if (property == null) return false;

            property.IsActive = !property.IsActive;
            property.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<PropertyResponse>> GetAllPropertiesAsync()
        {
            return await _context.Properties
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PropertyResponse
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms,
                    SquareFootage = p.SquareFootage,
                    Address = p.Address,
                    City = p.City,
                    State = p.State,
                    ZipCode = p.ZipCode,
                    IsActive = p.IsActive,
                    IsFeatured = p.IsFeatured,
                    Features = new List<string>(),
                    Images = new List<string>(),
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt
                })
                .ToListAsync();
        }

        // MISSING METHODS - Add these to your PropertyService
        public async Task<int> GetTotalPropertiesCountAsync()
        {
            return await _context.Properties.Where(p => p.IsActive).CountAsync();
        }

        public async Task<decimal> GetPropertiesGrowthPercentageAsync()
        {
            var thirtyDaysAgo = DateTime.UtcNow.AddDays(-30);
            var sixtyDaysAgo = DateTime.UtcNow.AddDays(-60);

            var currentMonthProperties = await _context.Properties
                .Where(p => p.IsActive && p.CreatedAt >= thirtyDaysAgo)
                .CountAsync();

            var previousMonthProperties = await _context.Properties
                .Where(p => p.IsActive && p.CreatedAt >= sixtyDaysAgo && p.CreatedAt < thirtyDaysAgo)
                .CountAsync();

            if (previousMonthProperties == 0) return currentMonthProperties > 0 ? 100 : 0;

            return Math.Round((decimal)(currentMonthProperties - previousMonthProperties) / previousMonthProperties * 100, 2);
        }
    }
}
// src/Estatia.Application/Interfaces/IPropertyApiService.cs
using Estatia.Application.DTOs;
using Microsoft.AspNetCore.Http;

namespace Estatia.Application.Interfaces
{
    public interface IPropertyApiService
    {
        // Dashboard and stats methods
        Task<int> GetTotalPropertiesCountAsync();
        Task<decimal> GetPropertiesGrowthPercentageAsync();
        Task<PropertyStatsResponse> GetPropertyStatsAsync();

        // CRUD operations for API
        Task<PropertyListResponse> GetPropertiesAsync(PropertySearchCriteria? criteria, int page, int pageSize);
        Task<PropertyResponse?> GetPropertyByIdAsync(int id);
        Task<PropertyResponse> CreatePropertyAsync(CreatePropertyRequest request);
        Task<PropertyResponse?> UpdatePropertyAsync(int id, UpdatePropertyRequest request);
        Task<bool> DeletePropertyAsync(int id);

        // Search and featured properties
        Task<IEnumerable<PropertyResponse>> SearchPropertiesAsync(PropertySearchCriteria criteria);
        Task<IEnumerable<PropertyResponse>> GetFeaturedPropertiesAsync(int count);

        // Image management
        Task<IEnumerable<string>> GetPropertyImagesAsync(int propertyId);
        Task<string> UploadPropertyImagesAsync(IFormFileCollection files);
    }
}
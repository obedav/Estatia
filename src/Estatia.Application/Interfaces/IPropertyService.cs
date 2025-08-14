using Estatia.Application.DTOs;

namespace Estatia.Application.Interfaces
{
    public interface IPropertyService
    {
        Task<PropertyResponse> GetPropertyAsync(int id);
        Task<IEnumerable<PropertyResponse>> GetPropertiesAsync();
        Task<PropertyResponse> CreatePropertyAsync(PropertyUploadRequest request);
        Task<PropertyResponse> UpdatePropertyAsync(int id, PropertyUploadRequest request);
        Task<bool> DeletePropertyAsync(int id);
        Task<PropertyStatsResponse> GetPropertyStatsAsync();
        Task<IEnumerable<PropertyResponse>> SearchPropertiesAsync(PropertySearchCriteria criteria);
        Task<List<PropertyResponse>> GetFeaturedPropertiesAsync(int count);
        Task<List<PropertyResponse>> GetPropertiesByLocationAsync(string location, int count);
        Task<List<PropertyResponse>> GetPropertiesByPriceRangeAsync(decimal? minPrice, decimal? maxPrice, int count);
        Task<List<PropertyResponse>> GetPropertiesByTypeAsync(string propertyType, int count);
        Task<List<PropertyResponse>> GetRecentPropertiesAsync(int count);
        Task<List<PropertyResponse>> GetPropertiesByAgentAsync(string agentId);
        Task<PropertyResponse?> GetRandomPropertyAsync();
        Task<List<PropertyResponse>> GetSimilarPropertiesAsync(int propertyId, int count);
        Task<bool> ToggleFeaturedStatusAsync(int propertyId);
        Task<bool> ToggleActiveStatusAsync(int propertyId);
        Task<List<PropertyResponse>> GetAllPropertiesAsync();
        Task<int> GetTotalPropertiesCountAsync();
        Task<decimal> GetPropertiesGrowthPercentageAsync();
    }
}
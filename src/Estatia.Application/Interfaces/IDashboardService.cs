namespace Estatia.Application.Interfaces
{
    public interface IDashboardService
    {
        Task<int> GetTotalLeadsCountAsync();
        Task<int> GetTotalConversationsCountAsync();
        Task<decimal> GetConversionRateAsync();
        Task<decimal> GetLeadsGrowthPercentageAsync();
        Task<decimal> GetConversationsGrowthPercentageAsync();
        Task<decimal> GetConversionRateGrowthPercentageAsync();
        Task<List<object>> GetRecentActivitiesAsync();
        Task<List<object>> GetWeeklyActivityAsync();
    }
}
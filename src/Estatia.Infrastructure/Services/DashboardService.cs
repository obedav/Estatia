using Estatia.Application.Interfaces;
using Estatia.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Estatia.Infrastructure.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly ApplicationDbContext _context;

        public DashboardService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<int> GetTotalLeadsCountAsync()
        {
            return await _context.Conversations.CountAsync(c => c.IsLead == true);
        }

        public async Task<int> GetTotalConversationsCountAsync()
        {
            return await _context.Conversations.CountAsync();
        }

        public async Task<decimal> GetConversionRateAsync()
        {
            var totalLeads = await GetTotalLeadsCountAsync();
            var convertedLeads = await _context.Conversations.CountAsync(c => c.IsConverted == true);
            return totalLeads > 0 ? (decimal)convertedLeads / totalLeads * 100 : 0;
        }

        public async Task<decimal> GetLeadsGrowthPercentageAsync()
        {
            var currentMonth = await _context.Conversations
                .Where(c => c.CreatedAt >= DateTime.Now.AddDays(-30) && c.IsLead == true)
                .CountAsync();
            var previousMonth = await _context.Conversations
                .Where(c => c.CreatedAt >= DateTime.Now.AddDays(-60) &&
                           c.CreatedAt < DateTime.Now.AddDays(-30) &&
                           c.IsLead == true)
                .CountAsync();

            return previousMonth > 0 ? ((decimal)(currentMonth - previousMonth) / previousMonth) * 100 : 0;
        }

        public async Task<decimal> GetConversationsGrowthPercentageAsync()
        {
            var currentMonth = await _context.Conversations
                .Where(c => c.CreatedAt >= DateTime.Now.AddDays(-30))
                .CountAsync();
            var previousMonth = await _context.Conversations
                .Where(c => c.CreatedAt >= DateTime.Now.AddDays(-60) &&
                           c.CreatedAt < DateTime.Now.AddDays(-30))
                .CountAsync();

            return previousMonth > 0 ? ((decimal)(currentMonth - previousMonth) / previousMonth) * 100 : 0;
        }

        public async Task<decimal> GetConversionRateGrowthPercentageAsync()
        {
            var currentRate = await GetConversionRateAsync();

            var previousPeriodLeads = await _context.Conversations
                .Where(c => c.CreatedAt >= DateTime.Now.AddDays(-60) &&
                           c.CreatedAt < DateTime.Now.AddDays(-30) &&
                           c.IsLead == true)
                .CountAsync();
            var previousPeriodConverted = await _context.Conversations
                .Where(c => c.CreatedAt >= DateTime.Now.AddDays(-60) &&
                           c.CreatedAt < DateTime.Now.AddDays(-30) &&
                           c.IsConverted == true)
                .CountAsync();

            var previousRate = previousPeriodLeads > 0 ? (decimal)previousPeriodConverted / previousPeriodLeads * 100 : 0;

            return previousRate > 0 ? ((currentRate - previousRate) / previousRate) * 100 : 0;
        }

        public async Task<List<object>> GetRecentActivitiesAsync()
        {
            var activities = await _context.Conversations
                .OrderByDescending(c => c.CreatedAt)
                .Take(10)
                .Select(c => new {
                    Id = c.Id,
                    Type = "Conversation",
                    Description = "New conversation started",
                    CreatedAt = c.CreatedAt
                })
                .ToListAsync();

            return activities.Cast<object>().ToList();
        }

        public async Task<List<object>> GetWeeklyActivityAsync()
        {
            var weeklyData = await _context.Conversations
                .Where(c => c.CreatedAt >= DateTime.Now.AddDays(-7))
                .GroupBy(c => c.CreatedAt.Date)
                .Select(g => new { Date = g.Key, Count = g.Count() })
                .OrderBy(x => x.Date)
                .ToListAsync();

            return weeklyData.Cast<object>().ToList();
        }
    }
}
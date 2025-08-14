using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Estatia.Application.DTOs;
using Estatia.Application.Interfaces;

namespace Estatia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DashboardController : ControllerBase
    {
        private readonly IPropertyService _propertyService;
        private readonly IConversationService _conversationService;
        private readonly ILogger<DashboardController> _logger;

        public DashboardController(
            IPropertyService propertyService,
            IConversationService conversationService,
            ILogger<DashboardController> logger)
        {
            _propertyService = propertyService;
            _conversationService = conversationService;
            _logger = logger;
        }

        /// <summary>
        /// Get dashboard statistics and metrics
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<DashboardStatsResponse>> GetDashboardStats()
        {
            try
            {
                var stats = new DashboardStatsResponse
                {
                    TotalProperties = await _propertyService.GetTotalPropertiesCountAsync(),
                    TotalLeads = await _conversationService.GetTotalLeadsCountAsync(),
                    TotalConversations = await _conversationService.GetTotalConversationsCountAsync(),
                    ConversionRate = await _conversationService.GetConversionRateAsync(),
                    PropertiesGrowth = await _propertyService.GetPropertiesGrowthPercentageAsync(),
                    LeadsGrowth = await _conversationService.GetLeadsGrowthPercentageAsync(),
                    ConversationsGrowth = await _conversationService.GetConversationsGrowthPercentageAsync(),
                    ConversionRateGrowth = await _conversationService.GetConversionRateGrowthPercentageAsync()
                };

                return Ok(stats);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting dashboard statistics");
                return StatusCode(500, "An error occurred while retrieving dashboard statistics");
            }
        }

        /// <summary>
        /// Get recent activity for dashboard
        /// </summary>
        [HttpGet("recent-activity")]
        public async Task<ActionResult<IEnumerable<RecentActivityResponse>>> GetRecentActivity()
        {
            try
            {
                var activities = await _conversationService.GetRecentActivitiesAsync(10);
                return Ok(activities);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting recent activity");
                return StatusCode(500, "An error occurred while retrieving recent activity");
            }
        }

        /// <summary>
        /// Get weekly activity data for charts
        /// </summary>
        [HttpGet("weekly-activity")]
        public async Task<ActionResult<WeeklyActivityResponse>> GetWeeklyActivity()
        {
            try
            {
                var weeklyData = await _conversationService.GetWeeklyActivityAsync();
                return Ok(weeklyData);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting weekly activity");
                return StatusCode(500, "An error occurred while retrieving weekly activity");
            }
        }
    }
}
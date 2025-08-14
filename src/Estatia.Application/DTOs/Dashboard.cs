// Add these to your Estatia.Application/DTOs folder

namespace Estatia.Application.DTOs
{
    public class DashboardStatsResponse
    {
        public int TotalProperties { get; set; }
        public int TotalLeads { get; set; }
        public int TotalConversations { get; set; }
        public decimal ConversionRate { get; set; }
        public decimal PropertiesGrowth { get; set; }
        public decimal LeadsGrowth { get; set; }
        public decimal ConversationsGrowth { get; set; }
        public decimal ConversionRateGrowth { get; set; }
    }

    public class RecentActivityResponse
    {
        public string Id { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty; // "lead_captured", "chat_started", "property_uploaded"
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public string UserEmail { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public string Icon { get; set; } = string.Empty;
        public string Color { get; set; } = string.Empty;
    }

    public class WeeklyActivityResponse
    {
        public List<WeeklyActivityData> Activities { get; set; } = new();
        public List<string> Labels { get; set; } = new();
    }

    public class WeeklyActivityData
    {
        public string Day { get; set; } = string.Empty;
        public int ConversationsStarted { get; set; }
        public int LeadsCaptured { get; set; }
        public int PropertiesViewed { get; set; }
        public DateTime Date { get; set; }
    }
}
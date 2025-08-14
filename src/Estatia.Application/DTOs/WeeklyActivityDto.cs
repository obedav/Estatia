// src/Estatia.Application/DTOs/WeeklyActivityDto.cs
namespace Estatia.Application.DTOs
{
    public class WeeklyActivityDto
    {
        public DateTime Week { get; set; }
        public string WeekLabel { get; set; } = string.Empty;
        public int ConversationCount { get; set; }
        public int MessageCount { get; set; }
        public int LeadCount { get; set; }
        public int PropertyViewCount { get; set; }
        public decimal ConversionRate { get; set; }
        public decimal Revenue { get; set; }
    }
}
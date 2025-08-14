using System;
using System.Collections.Generic;

namespace Estatia.Domain.Entities
{
    public class ChatContext
    {
        public string ConversationId { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string SessionId { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime LastUpdated { get; set; } = DateTime.UtcNow;

        // Chat-specific context
        public string CurrentTopic { get; set; } = string.Empty;
        public Dictionary<string, object> Metadata { get; set; } = new();

        // Property-related context (since this appears to be a real estate app)
        public string? PropertyId { get; set; }
        public string? SearchCriteria { get; set; }
        public List<string> UserPreferences { get; set; } = new();

        // Chat history context
        public int MessageCount { get; set; }
        public string LastUserMessage { get; set; } = string.Empty;
        public string LastBotResponse { get; set; } = string.Empty;

        // User information context
        public string? UserEmail { get; set; }
        public string? UserPhone { get; set; }
        public string? UserName { get; set; }
        public string? Location { get; set; }
        public string? PropertyType { get; set; }
        public decimal? MinPrice { get; set; }
        public decimal? MaxPrice { get; set; }

        public List<PropertyInfo> RecentProperties { get; set; } = new();
    }
}
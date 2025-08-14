

namespace Estatia.Application.DTOs.Chat

{
    public class ChatMessageResponse
    {
        public string Response { get; set; } = string.Empty;
        public string ConversationId { get; set; } = string.Empty;
        public bool IsSuccess { get; set; } = true;
        public string? ErrorMessage { get; set; }
        public List<string> SuggestedQuestions { get; set; } = new();
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
        public int? TokensUsed { get; set; }
        public decimal? EstimatedCost { get; set; }

        // Property suggestions if relevant
        public List<PropertySuggestion>? PropertySuggestions { get; set; }
    }

    public class PropertySuggestion
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public string PropertyType { get; set; } = string.Empty;
        public int Bedrooms { get; set; }
        public int Bathrooms { get; set; }
        public string? ImageUrl { get; set; }
        public string ReasonForSuggestion { get; set; } = string.Empty;
    }
}
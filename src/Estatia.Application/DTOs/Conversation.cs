// Add these to your Estatia.Application/DTOs folder

namespace Estatia.Application.DTOs
{
   

    public class ConversationSummaryResponse
    {
        public string Id { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public string UserEmail { get; set; } = string.Empty;
        public DateTime StartedAt { get; set; }
        public DateTime LastMessageAt { get; set; }
        public int MessageCount { get; set; }
        public string Status { get; set; } = string.Empty; 
        public bool LeadCaptured { get; set; }
        public string LastMessage { get; set; } = string.Empty;
        public string? PropertyInterest { get; set; }
    }

    public class ConversationDetailResponse : ConversationSummaryResponse
    {
        public List<ConversationMessageResponse> Messages { get; set; } = new();
        public string? LeadNotes { get; set; }
        public string? ContactPhone { get; set; }
        public Dictionary<string, object> Metadata { get; set; } = new();
    }

    public class ConversationMessageResponse
    {
        public string Id { get; set; } = string.Empty;
        public string ConversationId { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public bool IsFromUser { get; set; }
        public DateTime CreatedAt { get; set; }
        public string? Metadata { get; set; }
    }

    public class UpdateConversationRequest
    {
        public string? Status { get; set; }
        public bool? LeadCaptured { get; set; }
        public string? LeadNotes { get; set; }
        public string? ContactPhone { get; set; }
    }

    public class CreateConversationRequest
    {
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public string UserEmail { get; set; } = string.Empty;
        public string InitialMessage { get; set; } = string.Empty;
    }
}
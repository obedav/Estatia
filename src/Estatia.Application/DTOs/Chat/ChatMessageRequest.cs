using System.ComponentModel.DataAnnotations;
using Estatia.Domain.Entities;


namespace Estatia.Application.DTOs.Chat
{
    public class ChatMessageRequest
    {
        [Required]
        public string Message { get; set; } = string.Empty;

        public string? ConversationId { get; set; }

        public string? PropertyId { get; set; }

        public ChatContext? Context { get; set; }

        // ? Add this line to support "User", "Assistant", or "System"
        public ChatMessageRole Role { get; set; } = ChatMessageRole.User;
    }

    // (rest of your DTOs stay unchanged)
}

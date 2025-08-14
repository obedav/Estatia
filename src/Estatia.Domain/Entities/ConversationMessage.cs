using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Estatia.Domain.Entities
{
    public class ConversationMessage
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string ConversationId { get; set; } = string.Empty;

        [Required]
        public string Message { get; set; } = string.Empty;

        public string? Response { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime Timestamp { get; set; } = DateTime.UtcNow; // Add this

        public int? TokensUsed { get; set; }
        public decimal? Cost { get; set; } // Add this
        public string? MessageType { get; set; } // Add this

        public bool IsFromUser { get; set; } = true;

        // Navigation property
        [ForeignKey(nameof(ConversationId))]
        public virtual Conversation Conversation { get; set; } = null!;
    }
}
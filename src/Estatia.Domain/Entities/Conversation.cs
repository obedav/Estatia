using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Estatia.Domain.Entities
{
    public class Conversation
    {
        [Key]
        public string Id { get; set; } = string.Empty;

        // Properties expected by your DbContext
        public string? SessionId { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
        public DateTime? StartTime { get; set; } // Add this
        public DateTime? EndTime { get; set; }   // Add this
        public bool IsLeadCaptured { get; set; } = false;

        // New properties for dashboard functionality
        public bool IsLead { get; set; } = false;
        public bool IsConverted { get; set; } = false;
        public string? LeadSource { get; set; }
        public DateTime? ConvertedAt { get; set; }

        // Other properties
        public string? Context { get; set; }
        public string? UserId { get; set; }
        public bool IsActive { get; set; } = true;

        // Navigation properties
        [ForeignKey(nameof(UserId))]
        public virtual ApplicationUser? User { get; set; }

        public virtual Lead? Lead { get; set; }

        public virtual ICollection<ConversationMessage> Messages { get; set; } = new List<ConversationMessage>();
    }
}
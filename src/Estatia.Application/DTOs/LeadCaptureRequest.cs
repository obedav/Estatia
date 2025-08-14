using System.ComponentModel.DataAnnotations;

namespace Estatia.Application.DTOs
{
    public class LeadCaptureRequest
    {
        [Required]
        public string ConversationId { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [StringLength(255)]
        public string Email { get; set; } = string.Empty;

        [Phone]
        [StringLength(20)]
        public string? Phone { get; set; }

        [StringLength(100)]
        public string? PreferredLocation { get; set; }

        [StringLength(50)]
        public string? PropertyType { get; set; }

        [Range(0, double.MaxValue)]
        public decimal? MinBudget { get; set; }

        [Range(0, double.MaxValue)]
        public decimal? MaxBudget { get; set; }

        [Range(0, 20)]
        public int? MinBedrooms { get; set; }

        [Range(0, 20)]
        public int? MaxBedrooms { get; set; }

        [StringLength(1000)]
        public string? AdditionalNotes { get; set; }

        public List<string> InterestedFeatures { get; set; } = new();

        public DateTime PreferredContactTime { get; set; } = DateTime.UtcNow;

        [StringLength(20)]
        public string PreferredContactMethod { get; set; } = "Email"; // Email, Phone, Text

        public bool MarketingOptIn { get; set; } = false;
    }

    public class LeadCaptureResponse
    {
        public bool IsSuccess { get; set; }
        public string Message { get; set; } = string.Empty;
        public int? LeadId { get; set; }
        public string? ErrorMessage { get; set; }
        public DateTime CapturedAt { get; set; } = DateTime.UtcNow;
    }
}
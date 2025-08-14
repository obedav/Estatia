namespace Estatia.Application.DTOs
{
    public class SaveLeadRequest
    {
        public string ConversationId { get; set; } = string.Empty;
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public string? PropertyType { get; set; }
        public string? Location { get; set; }
        public decimal? Budget { get; set; }
        public string? Notes { get; set; }
    }
}
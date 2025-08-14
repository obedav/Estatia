// src/Estatia.Application/DTOs/RecentActivityDto.cs
namespace Estatia.Application.DTOs
{
    public class RecentActivityDto
    {
        public int Id { get; set; }
        public string ActivityType { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public string? UserId { get; set; }
        public string? UserName { get; set; }
        public string? EntityType { get; set; }
        public int? EntityId { get; set; }
        public string? Icon { get; set; }
    }
}
// src/Estatia.Application/DTOs/UpdateConversationDto.cs
namespace Estatia.Application.DTOs
{
    public class UpdateConversationDto
    {
        public string? Title { get; set; }
        public bool? IsActive { get; set; }
        public string? Status { get; set; }
        public string? Notes { get; set; }
    }
}
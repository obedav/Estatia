using Estatia.Domain.Entities;

namespace Estatia.Application.DTOs
{
    public class ConversationListResponse
    {
        public List<Conversation> Data { get; set; } = new();
        public int Page { get; set; }
        public int PageSize { get; set; }
        public int Total { get; set; }
        public int TotalPages => (int)Math.Ceiling((double)Total / PageSize);
    }
}
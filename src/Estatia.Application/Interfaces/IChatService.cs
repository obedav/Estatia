using Estatia.Application.DTOs.Chat;
using Estatia.Domain.Entities;

namespace Estatia.Application.Interfaces
{
    public interface IChatService
    {
        Task<ChatMessageResponse> ProcessMessageAsync(ChatMessageRequest request);
        Task<List<string>> GetSuggestedQuestionsAsync(string conversationId);
        Task SaveLeadInformationAsync(string conversationId, ChatContext context);
    }
}
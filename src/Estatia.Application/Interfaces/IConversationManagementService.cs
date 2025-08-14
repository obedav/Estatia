using Estatia.Domain.Entities;

namespace Estatia.Application.Interfaces
{
    public interface IConversationManagementService
    {
        Task<List<Conversation>> GetConversationsAsync();
        Task<List<ConversationMessage>> GetConversationMessagesAsync(string conversationId);
        Task UpdateConversationAsync(string conversationId, object updateDto);
        Task<byte[]> ExportConversationsAsync();
    }
}
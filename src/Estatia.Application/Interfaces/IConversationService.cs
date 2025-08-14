// src/Estatia.Application/Interfaces/IConversationService.cs
using Estatia.Application.DTOs;
using Estatia.Application.DTOs.Chat;
using Estatia.Domain.Entities;

namespace Estatia.Application.Interfaces
{
    public interface IConversationService
    {
        // Existing chat-related methods
        Task<Conversation> CreateOrGetConversationAsync(string conversationId, ChatContext? context = null);
        Task<ConversationMessage> SaveMessageAsync(string conversationId, string userMessage, string aiResponse, int? tokensUsed = null);
        Task<List<ConversationMessage>> GetConversationHistoryAsync(string conversationId, int limit = 10);
        Task UpdateConversationContextAsync(string conversationId, ChatContext context);
        Task<List<Conversation>> GetRecentConversationsAsync(int limit = 50);
        Task<Conversation?> GetConversationByIdAsync(string conversationId);
        Task<bool> DeleteConversationAsync(string conversationId);

        // API methods for controllers
        Task<IEnumerable<Conversation>> GetConversationsAsync(int page, int pageSize);
        Task<IEnumerable<ConversationMessage>> GetConversationMessagesAsync(int conversationId);
        Task<Conversation?> UpdateConversationAsync(int id, UpdateConversationDto request);
        Task<byte[]> ExportConversationsAsync();

        // Dashboard methods
        Task<int> GetTotalLeadsCountAsync();
        Task<int> GetTotalConversationsCountAsync();
        Task<decimal> GetConversionRateAsync();
        Task<decimal> GetLeadsGrowthPercentageAsync();
        Task<decimal> GetConversationsGrowthPercentageAsync();
        Task<decimal> GetConversionRateGrowthPercentageAsync();
        Task<ConversationListResponse> GetConversationsAsync(
        string? search,
        string? status,
        bool? leadCaptured,
        int page,
        int pageSize);

        Task<IEnumerable<WeeklyActivityDto>> GetWeeklyActivityAsync();
        Task<IEnumerable<RecentActivityDto>> GetRecentActivitiesAsync(int count);
    }
}
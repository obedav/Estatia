using Estatia.Application.DTOs.Chat;
using System.Reflection;
using Estatia.Domain.Entities;

namespace Estatia.Application.Interfaces
{
    public interface IOpenAIService
    {
        Task<ChatMessageResponse> ProcessChatMessageAsync(ChatMessageRequest request);
        Task<List<string>> GenerateSuggestedQuestionsAsync(string context);
        // Fixed:
        Task<string> GeneratePropertyDescriptionAsync(Estatia.Domain.Entities.PropertyInfo property);
    }
}
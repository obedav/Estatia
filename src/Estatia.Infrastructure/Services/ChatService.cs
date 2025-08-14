using Estatia.Application.Interfaces;
using Estatia.Application.DTOs.Chat;
using Microsoft.Extensions.Logging;
using Estatia.Domain.Entities;

namespace Estatia.Infrastructure.Services
{
    public class ChatService : IChatService
    {
        private readonly IOpenAIService _openAIService;
        private readonly IConversationService _conversationService;
        private readonly ILogger<ChatService> _logger;

        public ChatService(
            IOpenAIService openAIService,
            IConversationService conversationService,
            ILogger<ChatService> logger)
        {
            _openAIService = openAIService;
            _conversationService = conversationService;
            _logger = logger;
        }

        public async Task<ChatMessageResponse> ProcessMessageAsync(ChatMessageRequest request)
        {
            try
            {
                // Process message with OpenAI
                var response = await _openAIService.ProcessChatMessageAsync(request);

                if (response.IsSuccess)
                {
                    // Save conversation to database
                    await _conversationService.SaveMessageAsync(
                        response.ConversationId,
                        request.Message,
                        response.Response
                    );

                    // Update context if provided
                    if (request.Context != null)
                    {
                        await _conversationService.UpdateConversationContextAsync(
                            response.ConversationId,
                            request.Context
                        );
                    }
                }

                return response;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing chat message");

                // Return error response instead of throwing
                return new ChatMessageResponse
                {
                    Response = "I'm sorry, I'm experiencing technical difficulties. Please try again later.",
                    ConversationId = request.ConversationId ?? Guid.NewGuid().ToString(),
                    IsSuccess = false,
                    ErrorMessage = ex.Message
                };
            }
        }

        public async Task<List<string>> GetSuggestedQuestionsAsync(string conversationId)
        {
            try
            {
                var history = await _conversationService.GetConversationHistoryAsync(conversationId, 3);
                var context = string.Join(" ", history.Select(h => h.Response));

                return await _openAIService.GenerateSuggestedQuestionsAsync(context);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting suggested questions for conversation {ConversationId}", conversationId);
                return new List<string>
                {
                    "What's your budget range?",
                    "Which areas are you most interested in?",
                    "Would you like to schedule a viewing?"
                };
            }
        }

        public async Task SaveLeadInformationAsync(string conversationId, ChatContext context)
        {
            try
            {
                await _conversationService.UpdateConversationContextAsync(conversationId, context);
                _logger.LogInformation("Lead information saved for conversation {ConversationId}", conversationId);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error saving lead information for conversation {ConversationId}", conversationId);
                throw;
            }
        }
    }
}
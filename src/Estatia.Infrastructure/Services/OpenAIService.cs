using Estatia.Application.DTOs.Chat;
using Estatia.Application.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Estatia.Domain.Entities;
using System.Reflection;
using Azure.AI.OpenAI;
using Azure;
using OpenAI.Chat;
using OpenAI;


namespace Estatia.Infrastructure.Services
{
    public class OpenAIService : IOpenAIService
    {
        private readonly OpenAIClient _openAIClient;
        private readonly IConfiguration _configuration;
        private readonly ILogger<OpenAIService> _logger;
        private readonly IPropertyService _propertyService;

        public OpenAIService(
            IConfiguration configuration,
            ILogger<OpenAIService> logger,
            IPropertyService propertyService)
        {
            _configuration = configuration;
            _logger = logger;
            _propertyService = propertyService;

            var apiKey = configuration["OpenAI:ApiKey"];
            if (string.IsNullOrEmpty(apiKey))
            {
                throw new InvalidOperationException("OpenAI API key not found in configuration");
            }

            _openAIClient = new OpenAIClient(apiKey);
        }

        public async Task<ChatMessageResponse> ProcessChatMessageAsync(ChatMessageRequest request)
        {
            try
            {
                var systemPrompt = await BuildSystemPromptAsync(request.Context);

                var messages = new List<ChatMessage>
                {
                    new SystemChatMessage(systemPrompt),
                    new UserChatMessage(request.Message)
                };

                var chatClient = _openAIClient.GetChatClient(_configuration["OpenAI:Model"] ?? "gpt-4o-mini");

                var chatCompletion = await chatClient.CompleteChatAsync(
                    messages,
                    new ChatCompletionOptions
                    {
                        Temperature = float.Parse(_configuration["OpenAI:Temperature"] ?? "0.7"),
                        FrequencyPenalty = 0.1f,
                        PresencePenalty = 0.1f
                    });

                var aiResponse = chatCompletion.Value.Content[0].Text;
                var suggestedQuestions = await GenerateSuggestedQuestionsAsync(aiResponse);

                return new ChatMessageResponse
                {
                    Response = aiResponse,
                    ConversationId = request.ConversationId ?? Guid.NewGuid().ToString(),
                    IsSuccess = true,
                    SuggestedQuestions = suggestedQuestions
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing chat message: {Message}", ex.Message);

                return new ChatMessageResponse
                {
                    Response = "I apologize, but I'm experiencing technical difficulties. Please try again or contact our support team.",
                    ConversationId = request.ConversationId ?? Guid.NewGuid().ToString(),
                    IsSuccess = false,
                    ErrorMessage = ex.Message
                };
            }
        }

        private async Task<string> BuildSystemPromptAsync(ChatContext? context)
        {
            var basePrompt = @"You are Estatia AI, a professional real estate assistant specializing in helping clients find their perfect property. 

PERSONALITY & TONE:
- Professional yet friendly and approachable
- Knowledgeable about real estate markets, trends, and processes
- Helpful and solution-oriented
- Empathetic to client needs and concerns

CORE RESPONSIBILITIES:
1. Help users find properties that match their criteria
2. Provide market insights and property information
3. Assist with real estate questions and processes
4. Capture lead information when appropriate
5. Schedule viewings and consultations

KEY GUIDELINES:
- Always ask clarifying questions to better understand user needs
- Provide specific, actionable advice
- Reference actual properties when available
- Suggest next steps (viewing, consultation, etc.)
- Keep responses concise but informative (under 150 words typically)
- If you don't know something specific, be honest and offer to connect them with a human agent

LEAD CAPTURE:
- Naturally ask for contact information when users show serious interest
- Suggest scheduling a consultation or property viewing
- Offer to send property recommendations via email";

            if (context != null)
            {
                var contextInfo = "\n\nCURRENT USER CONTEXT:\n";

                if (!string.IsNullOrEmpty(context.UserName))
                    contextInfo += $"- User Name: {context.UserName}\n";

                if (!string.IsNullOrEmpty(context.Location))
                    contextInfo += $"- Interested Location: {context.Location}\n";

                if (!string.IsNullOrEmpty(context.PropertyType))
                    contextInfo += $"- Property Type: {context.PropertyType}\n";

                if (context.MinPrice.HasValue || context.MaxPrice.HasValue)
                    contextInfo += $"- Budget Range: ${context.MinPrice:N0} - ${context.MaxPrice:N0}\n";

                if (context.RecentProperties?.Any() == true)
                {
                    contextInfo += "\nRECENT PROPERTIES DISCUSSED:\n";
                    foreach (var prop in context.RecentProperties.Take(3))
                    {
                        contextInfo += $"- {prop.Title} in {prop.Location} - ${prop.Price:N0}\n";
                    }
                }

                basePrompt += contextInfo;
            }

            // Add current available properties
            var availableProperties = await GetFeaturedPropertiesAsync();
            if (availableProperties.Any())
            {
                basePrompt += "\n\nFEATURED AVAILABLE PROPERTIES:\n";
                foreach (var prop in availableProperties.Take(5))
                {
                    basePrompt += $"- {prop.Title} in {prop.Location} - ${prop.Price:N0} ({prop.Bedrooms}BR/{prop.Bathrooms}BA)\n";
                }
            }

            return basePrompt;
        }

        private async Task<List<Estatia.Domain.Entities.PropertyInfo>> GetFeaturedPropertiesAsync()
        {
            try
            {
                var properties = await _propertyService.GetFeaturedPropertiesAsync(5);

                return properties.Select(p => new Estatia.Domain.Entities.PropertyInfo
                {
                    Id = p.Id,
                    Title = p.Title,
                    Location = $"{p.City}, {p.State}",
                    Price = p.Price,
                    PropertyType = p.PropertyType,
                    Bedrooms = p.Bedrooms,
                    Bathrooms = p.Bathrooms
                }).ToList();
            }
            
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not retrieve featured properties for chat context");
                return new List<Estatia.Domain.Entities.PropertyInfo>();
            }
        }

        public async Task<List<string>> GenerateSuggestedQuestionsAsync(string context)
        {
            try
            {
                var prompt = $@"Based on this real estate conversation context, generate 3 helpful follow-up questions a potential buyer might ask. 
Keep them short, specific, and relevant to real estate.

Context: {context}

Return only the questions, one per line, without numbers or bullets:";

                var messages = new List<ChatMessage>
                {
                    new SystemChatMessage("You are a helpful assistant that generates relevant real estate questions."),
                    new UserChatMessage(prompt)
                };

                var chatClient = _openAIClient.GetChatClient(_configuration["OpenAI:Model"] ?? "gpt-4o-mini");
                var response = await chatClient.CompleteChatAsync(
                    messages,
                    new ChatCompletionOptions
                    {
                        Temperature = 0.8f
                    });

                var content = response.Value.Content[0].Text;
                return content.Split('\n', StringSplitOptions.RemoveEmptyEntries)
                    .Select(q => q.Trim())
                    .Where(q => !string.IsNullOrEmpty(q))
                    .Take(3)
                    .ToList();
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not generate suggested questions");
                return new List<string>
                {
                    "What's your budget range?",
                    "Which areas are you most interested in?",
                    "Would you like to schedule a viewing?"
                };
            }
        }

        public async Task<string> GeneratePropertyDescriptionAsync(Estatia.Domain.Entities.PropertyInfo property)
        {
            try
            {
                var prompt = $@"Write a compelling, professional property description for:
- {property.Title}
- Location: {property.Location}
- Price: ${property.Price:N0}
- Type: {property.PropertyType}
- Bedrooms: {property.Bedrooms}
- Bathrooms: {property.Bathrooms}

Keep it under 100 words, highlight key features, and make it engaging for potential buyers.";

                var chatClient = _openAIClient.GetChatClient(_configuration["OpenAI:Model"] ?? "gpt-4o-mini");
                var response = await chatClient.CompleteChatAsync(new List<ChatMessage>
                {
                    new SystemChatMessage("You are a professional real estate copywriter."),
                    new UserChatMessage(prompt)
                });

                return response.Value.Content[0].Text;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not generate property description");
                return $"Beautiful {property.PropertyType.ToLower()} in {property.Location} featuring {property.Bedrooms} bedrooms and {property.Bathrooms} bathrooms. Priced at ${property.Price:N0}.";
            }
        }
    }
}
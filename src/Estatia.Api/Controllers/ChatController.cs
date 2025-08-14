using Estatia.Application.DTOs;
using Estatia.Application.DTOs.Chat;
using Estatia.Application.Interfaces;
using Estatia.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Estatia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChatController : ControllerBase
    {
        private readonly IChatService _chatService;
        private readonly ILogger<ChatController> _logger;

        public ChatController(IChatService chatService, ILogger<ChatController> logger)
        {
            _chatService = chatService;
            _logger = logger;
        }

        [HttpPost("message")]
        public async Task<ActionResult<ChatMessageResponse>> ProcessMessage([FromBody] ChatMessageRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                var response = await _chatService.ProcessMessageAsync(request);
                return Ok(response);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing chat message");
                return StatusCode(500, new ChatMessageResponse
                {
                    Response = "I'm sorry, I'm experiencing technical difficulties. Please try again later.",
                    IsSuccess = false,
                    ErrorMessage = "Internal server error"
                });
            }
        }

        [HttpPost("suggested-questions/{conversationId}")]
        public async Task<ActionResult<List<string>>> GetSuggestedQuestions(string conversationId)
        {
            try
            {
                var questions = await _chatService.GetSuggestedQuestionsAsync(conversationId);
                return Ok(questions);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error generating suggested questions");
                return Ok(new List<string>());
            }
        }

        [HttpPost("lead-capture")]
        public async Task<ActionResult> SaveLeadInformation([FromBody] SaveLeadRequest request)
        {
            try
            {
                // Create context from request properties
                var context = new ChatContext
                {
                    ConversationId = request.ConversationId,
                    UserEmail = request.Email,
                    UserName = $"{request.FirstName} {request.LastName}",
                    UserPhone = request.Phone,
                    PropertyType = request.PropertyType,
                    Location = request.Location,
                    MaxPrice = request.Budget
                };

                await _chatService.SaveLeadInformationAsync(request.ConversationId, context);
                return Ok(new { message = "Lead information saved successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error saving lead information");
                return StatusCode(500, new { error = "Failed to save lead information" });
            }
        }
    }
}
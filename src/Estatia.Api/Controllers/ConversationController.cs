using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Estatia.Application.DTOs;
using Estatia.Application.Interfaces;

namespace Estatia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ConversationController : ControllerBase
    {
        private readonly IConversationService _conversationService;
        private readonly ILogger<ConversationController> _logger;

        public ConversationController(
            IConversationService conversationService,
            ILogger<ConversationController> logger)
        {
            _conversationService = conversationService;
            _logger = logger;
        }

        /// <summary>
        /// Get all conversations with filtering and pagination
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<ConversationListResponse>> GetConversations(
            [FromQuery] string? search = null,
            [FromQuery] string? status = null,
            [FromQuery] bool? leadCaptured = null,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 20)
        {
            try
            {
                var conversations = await _conversationService.GetConversationsAsync(
                    search, status, leadCaptured, page, pageSize);

                return Ok(conversations);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting conversations");
                return StatusCode(500, "An error occurred while retrieving conversations");
            }
        }

        /// <summary>
        /// Get conversation by ID with full message history
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<ConversationDetailResponse>> GetConversation(string id)
        {
            try
            {
                var conversation = await _conversationService.GetConversationByIdAsync(id);

                if (conversation == null)
                {
                    return NotFound($"Conversation with ID {id} not found");
                }

                return Ok(conversation);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting conversation {ConversationId}", id);
                return StatusCode(500, "An error occurred while retrieving the conversation");
            }
        }

        /// <summary>
        /// Get conversation messages
        /// </summary>
        [HttpGet("{id}/messages")]
        public async Task<ActionResult<IEnumerable<ConversationMessageResponse>>> GetConversationMessages(
            string id,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 50)
        {
            try
            {
                var messages = await _conversationService.GetConversationMessagesAsync(int.Parse(id));
                return Ok(messages);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting messages for conversation {ConversationId}", id);
                return StatusCode(500, "An error occurred while retrieving conversation messages");
            }
        }

        /// <summary>
        /// Update conversation status or lead capture status
        /// </summary>
        [HttpPatch("{id}")]
        public async Task<ActionResult> UpdateConversation(string id, [FromBody] UpdateConversationRequest request)
        {
            try
            {
                var updateDto = new UpdateConversationDto
                {
                    Title = request.Status,
                    IsActive = request.LeadCaptured,
                    Status = request.Status,
                    Notes = request.LeadNotes
                };
                var conversation = await _conversationService.UpdateConversationAsync(int.Parse(id), updateDto);
                var success = conversation != null;

                if (!success)
                {
                    return NotFound($"Conversation with ID {id} not found");
                }

                return Ok(new { message = "Conversation updated successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating conversation {ConversationId}", id);
                return StatusCode(500, "An error occurred while updating the conversation");
            }
        }

        /// <summary>
        /// Delete conversation
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteConversation(string id)
        {
            try
            {
                var success = await _conversationService.DeleteConversationAsync(id);

                if (!success)
                {
                    return NotFound($"Conversation with ID {id} not found");
                }

                return Ok(new { message = "Conversation deleted successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting conversation {ConversationId}", id);
                return StatusCode(500, "An error occurred while deleting the conversation");
            }
        }

        /// <summary>
        /// Export conversations data
        /// </summary>
        [HttpGet("export")]
        public async Task<ActionResult> ExportConversations(
            [FromQuery] string format = "csv",
            [FromQuery] string? status = null,
            [FromQuery] bool? leadCaptured = null)
        {
            try
            {
                var exportData = await _conversationService.ExportConversationsAsync();

                var contentType = format.ToLower() == "json" ? "application/json" : "text/csv";
                var fileName = $"conversations_export_{DateTime.UtcNow:yyyyMMdd_HHmmss}.{format}";

                return File(exportData, contentType, fileName);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error exporting conversations");
                return StatusCode(500, "An error occurred while exporting conversations");
            }
        }
    }
}
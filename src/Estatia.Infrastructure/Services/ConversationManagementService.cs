using Estatia.Domain.Entities;
using Estatia.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Estatia.Application.Interfaces;

namespace Estatia.Infrastructure.Services
{
    public class ConversationManagementService : IConversationManagementService
    {
        private readonly ApplicationDbContext _context;

        public ConversationManagementService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<Conversation>> GetConversationsAsync()
        {
            return await _context.Conversations
                .Include(c => c.Messages)
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync();
        }

        public async Task<List<ConversationMessage>> GetConversationMessagesAsync(string conversationId)
        {
            return await _context.ConversationMessages
                .Where(m => m.ConversationId == conversationId)
                .OrderBy(m => m.CreatedAt)
                .ToListAsync();
        }

        public async Task UpdateConversationAsync(string conversationId, object updateDto)
        {
            var conversation = await _context.Conversations.FindAsync(conversationId);
            if (conversation != null)
            {
                // Placeholder implementation
                _context.Conversations.Update(conversation);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<byte[]> ExportConversationsAsync()
        {
            var conversations = await _context.Conversations
                .Include(c => c.Messages)
                .ToListAsync();

            var json = System.Text.Json.JsonSerializer.Serialize(conversations, new System.Text.Json.JsonSerializerOptions
            {
                WriteIndented = true
            });

            return System.Text.Encoding.UTF8.GetBytes(json);
        }
    }
}
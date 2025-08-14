using Estatia.Application.DTOs;
using Estatia.Application.DTOs.Chat;
using Estatia.Application.Interfaces;
using Estatia.Domain.Entities;
using Estatia.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using System.Text.Json;



namespace Estatia.Infrastructure.Services
{
    public class ConversationService : IConversationService
    {
        private readonly ApplicationDbContext _context;
        private readonly ILogger<ConversationService> _logger;

        public ConversationService(ApplicationDbContext context, ILogger<ConversationService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<Conversation> CreateOrGetConversationAsync(string conversationId, ChatContext? context = null)
        {
            // Try to find existing conversation by SessionId (using your existing schema)
            var conversation = await _context.Conversations
                .FirstOrDefaultAsync(c => c.SessionId == conversationId);

            if (conversation == null)
            {
                conversation = new Conversation
                {
                    Id = Guid.NewGuid().ToString(), // Generate a unique ID
                    SessionId = conversationId,
                    StartTime = DateTime.UtcNow,
                    EndTime = null,
                    IsLeadCaptured = false,
                    CreatedAt = DateTime.UtcNow,
                    UserId = string.Empty, // Fixed: Use string.Empty instead of null

                    // Store context info in existing fields if available
                    // You might need to add these fields to your Conversation entity
                    // or store them in a JSON field if you have one
                };

                _context.Conversations.Add(conversation);
                await _context.SaveChangesAsync();

                _logger.LogInformation("Created new conversation with SessionId: {SessionId}", conversationId);
            }

            return conversation;
        }

        public async Task<ConversationMessage> SaveMessageAsync(string conversationId, string userMessage, string aiResponse, int? tokensUsed = null)
        {
            var conversation = await CreateOrGetConversationAsync(conversationId);

            var message = new ConversationMessage
            {
                ConversationId = conversation.Id,
                Message = userMessage,
                Response = aiResponse,
                IsFromUser = false, // This represents the AI response
                MessageType = "assistant",
                TokensUsed = tokensUsed,
                Cost = CalculateCost(tokensUsed),
                Timestamp = DateTime.UtcNow,
                CreatedAt = DateTime.UtcNow
            };

            _context.ConversationMessages.Add(message);

            // Update conversation EndTime to track activity
            conversation.EndTime = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            _logger.LogInformation("Saved message for conversation {ConversationId}", conversationId);
            return message;
        }

        public async Task<List<ConversationMessage>> GetConversationHistoryAsync(string conversationId, int limit = 10)
        {
            var conversation = await _context.Conversations
                .FirstOrDefaultAsync(c => c.SessionId == conversationId);

            if (conversation == null)
                return new List<ConversationMessage>();

            return await _context.ConversationMessages
                .Where(m => m.ConversationId == conversation.Id)
                .OrderByDescending(m => m.Timestamp)
                .Take(limit)
                .OrderBy(m => m.Timestamp)
                .ToListAsync();
        }

        public async Task UpdateConversationContextAsync(string conversationId, ChatContext context)
        {
            var conversation = await _context.Conversations
                .FirstOrDefaultAsync(c => c.SessionId == conversationId);

            if (conversation != null)
            {
                // If user provides contact info, check if we should create/update a Lead
                if (!string.IsNullOrEmpty(context.UserEmail) && !conversation.IsLeadCaptured)
                {
                    await CreateLeadFromContextAsync(conversation, context);
                    conversation.IsLeadCaptured = true;
                }

                conversation.EndTime = DateTime.UtcNow;
                await _context.SaveChangesAsync();

                _logger.LogInformation("Updated context for conversation {ConversationId}", conversationId);
            }
        }

        public async Task<List<Conversation>> GetRecentConversationsAsync(int limit = 50)
        {
            return await _context.Conversations
                .OrderByDescending(c => c.CreatedAt)
                .Take(limit)
                .ToListAsync();
        }

        public async Task<Conversation?> GetConversationByIdAsync(string conversationId)
        {
            return await _context.Conversations
                .FirstOrDefaultAsync(c => c.SessionId == conversationId);
        }

        public async Task<bool> DeleteConversationAsync(string conversationId)
        {
            var conversation = await _context.Conversations
                .FirstOrDefaultAsync(c => c.SessionId == conversationId);

            if (conversation == null)
                return false;

            // Soft delete by setting EndTime
            conversation.EndTime = DateTime.UtcNow;

            // Also delete associated messages
            var messages = await _context.ConversationMessages
                .Where(m => m.ConversationId == conversation.Id)
                .ToListAsync();

            _context.ConversationMessages.RemoveRange(messages);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Deleted conversation {ConversationId}", conversationId);
            return true;
        }

        // MISSING METHODS - Add these to your ConversationService

        public async Task<ConversationListResponse> GetConversationsAsync(string? userId, string? propertyId, bool? isActive, int page, int pageSize)
        {
            var query = _context.Conversations.AsQueryable();

            // Apply filters
            if (!string.IsNullOrEmpty(userId))
                query = query.Where(c => c.UserId == userId);

            // Comment out PropertyId filter if property doesn't exist in Conversation entity
            // if (!string.IsNullOrEmpty(propertyId))
            //     query = query.Where(c => c.PropertyId == propertyId);

            if (isActive.HasValue)
                query = query.Where(c => isActive.Value ? c.EndTime == null : c.EndTime != null);

            var total = await query.CountAsync();
            var conversations = await query
                .OrderByDescending(c => c.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return new ConversationListResponse
            {
                Data = conversations,
                Page = page,
                PageSize = pageSize,
                Total = total
            };
        }


        public async Task<IEnumerable<Conversation>> GetConversationsAsync(int page, int pageSize)
        {
            return await _context.Conversations
                .OrderByDescending(c => c.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();
        }


        public async Task<IEnumerable<ConversationMessage>> GetConversationMessagesAsync(int conversationId)
        {
            // Find conversation by integer ID
            var conversation = await _context.Conversations
                .FirstOrDefaultAsync(c => c.Id == conversationId.ToString());

            if (conversation == null) return new List<ConversationMessage>();

            return await _context.ConversationMessages
                .Where(m => m.ConversationId == conversation.Id)
                .OrderBy(m => m.CreatedAt)
                .ToListAsync();
        }

        public async Task<Conversation?> UpdateConversationAsync(int id, UpdateConversationDto request)
        {
            var conversation = await _context.Conversations
                .FirstOrDefaultAsync(c => c.Id == id.ToString());

            if (conversation == null) return null;

           // if (!string.IsNullOrEmpty(request.Title))
            //    conversation.Title = request.Title;

            conversation.EndTime = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return conversation;
        }

        public async Task<byte[]> ExportConversationsAsync()
        {
            var conversations = await _context.Conversations
                .ToListAsync();

            var json = JsonSerializer.Serialize(conversations, new JsonSerializerOptions { WriteIndented = true });
            return System.Text.Encoding.UTF8.GetBytes(json);
        }

        public async Task<int> GetTotalLeadsCountAsync()
        {
            // Assuming a lead is a conversation that has been marked as lead captured
            return await _context.Conversations
                .Where(c => c.IsLeadCaptured)
                .CountAsync();
        }

        public async Task<int> GetTotalConversationsCountAsync()
        {
            return await _context.Conversations.CountAsync();
        }

        public async Task<decimal> GetConversionRateAsync()
        {
            var totalConversations = await GetTotalConversationsCountAsync();
            var totalLeads = await GetTotalLeadsCountAsync();

            return totalConversations > 0 ? Math.Round((decimal)totalLeads / totalConversations * 100, 2) : 0;
        }

        public async Task<decimal> GetLeadsGrowthPercentageAsync()
        {
            var thirtyDaysAgo = DateTime.UtcNow.AddDays(-30);
            var sixtyDaysAgo = DateTime.UtcNow.AddDays(-60);

            var currentMonthLeads = await _context.Conversations
                .Where(c => c.CreatedAt >= thirtyDaysAgo && c.IsLeadCaptured)
                .CountAsync();

            var previousMonthLeads = await _context.Conversations
                .Where(c => c.CreatedAt >= sixtyDaysAgo && c.CreatedAt < thirtyDaysAgo && c.IsLeadCaptured)
                .CountAsync();

            if (previousMonthLeads == 0) return currentMonthLeads > 0 ? 100 : 0;

            return Math.Round((decimal)(currentMonthLeads - previousMonthLeads) / previousMonthLeads * 100, 2);
        }

        public async Task<decimal> GetConversationsGrowthPercentageAsync()
        {
            var thirtyDaysAgo = DateTime.UtcNow.AddDays(-30);
            var sixtyDaysAgo = DateTime.UtcNow.AddDays(-60);

            var currentMonthConversations = await _context.Conversations
                .Where(c => c.CreatedAt >= thirtyDaysAgo)
                .CountAsync();

            var previousMonthConversations = await _context.Conversations
                .Where(c => c.CreatedAt >= sixtyDaysAgo && c.CreatedAt < thirtyDaysAgo)
                .CountAsync();

            if (previousMonthConversations == 0) return currentMonthConversations > 0 ? 100 : 0;

            return Math.Round((decimal)(currentMonthConversations - previousMonthConversations) / previousMonthConversations * 100, 2);
        }

        public async Task<decimal> GetConversionRateGrowthPercentageAsync()
        {
            var thirtyDaysAgo = DateTime.UtcNow.AddDays(-30);
            var sixtyDaysAgo = DateTime.UtcNow.AddDays(-60);

            // Calculate current month conversion rate
            var currentMonthConversations = await _context.Conversations
                .Where(c => c.CreatedAt >= thirtyDaysAgo)
                .CountAsync();
            var currentMonthLeads = await _context.Conversations
                .Where(c => c.CreatedAt >= thirtyDaysAgo && c.IsLeadCaptured)
                .CountAsync();
            var currentRate = currentMonthConversations > 0 ? (decimal)currentMonthLeads / currentMonthConversations * 100 : 0;

            // Calculate previous month conversion rate
            var previousMonthConversations = await _context.Conversations
                .Where(c => c.CreatedAt >= sixtyDaysAgo && c.CreatedAt < thirtyDaysAgo)
                .CountAsync();
            var previousMonthLeads = await _context.Conversations
                .Where(c => c.CreatedAt >= sixtyDaysAgo && c.CreatedAt < thirtyDaysAgo && c.IsLeadCaptured)
                .CountAsync();
            var previousRate = previousMonthConversations > 0 ? (decimal)previousMonthLeads / previousMonthConversations * 100 : 0;

            if (previousRate == 0) return currentRate > 0 ? 100 : 0;

            return Math.Round((currentRate - previousRate) / previousRate * 100, 2);
        }

        public async Task<IEnumerable<RecentActivityDto>> GetRecentActivitiesAsync(int count)
        {
            // Get recent conversations
            var recentConversationsRaw = await _context.Conversations
                .OrderByDescending(c => c.CreatedAt)
                .Take(count / 2)
                .ToListAsync();

            var recentConversations = recentConversationsRaw.Select(c =>
            {
                int.TryParse(c.Id, out int id);
                int.TryParse(c.Id, out int entityId);

                return new RecentActivityDto
                {
                    Id = id,
                    ActivityType = "Conversation",
                    Description = $"New conversation started",
                    Title = "New Conversation",
                    CreatedAt = c.CreatedAt,
                    EntityType = "Conversation",
                    EntityId = entityId == 0 ? (int?)null : entityId, // ✅ Fixed: Handle nullable
                    Icon = "💬"
                };
            }).ToList();

            var activities = new List<RecentActivityDto>();
            activities.AddRange(recentConversations);

            // Get recent messages
            var recentMessages = await _context.ConversationMessages
                .OrderByDescending(m => m.CreatedAt)
                .Take(count / 2)
                .Select(m => new RecentActivityDto
                {
                    Id = m.Id,
                    ActivityType = "Message",
                    Description = "New message received",
                    Title = "Message Activity",
                    CreatedAt = m.CreatedAt,
                    EntityType = "Message",
                    EntityId = m.Id,
                    Icon = "✉️"
                })
                .ToListAsync();

            activities.AddRange(recentMessages);

            // Return most recent `count` items
            return activities
                .OrderByDescending(a => a.CreatedAt)
                .Take(count);

        }

        public async Task<IEnumerable<WeeklyActivityDto>> GetWeeklyActivityAsync()
        {
            var activities = new List<WeeklyActivityDto>();

            for (int i = 0; i < 4; i++)
            {
                var weekStart = DateTime.UtcNow.AddDays(-7 * (i + 1));
                var weekEnd = weekStart.AddDays(7);

                var conversationCount = await _context.Conversations
                    .Where(c => c.CreatedAt >= weekStart && c.CreatedAt < weekEnd)
                    .CountAsync();

                var messageCount = await _context.ConversationMessages
                    .Where(m => m.CreatedAt >= weekStart && m.CreatedAt < weekEnd)
                    .CountAsync();

                var leadCount = await _context.Conversations
                    .Where(c => c.CreatedAt >= weekStart && c.CreatedAt < weekEnd && c.IsLeadCaptured)
                    .CountAsync();

                var conversionRate = conversationCount > 0 ? (decimal)leadCount / conversationCount * 100 : 0;

                activities.Add(new WeeklyActivityDto
                {
                    Week = weekStart,
                    WeekLabel = $"Week of {weekStart:MMM dd}",
                    ConversationCount = conversationCount,
                    MessageCount = messageCount,
                    LeadCount = leadCount,
                    PropertyViewCount = 0, // You can implement this if you track property views
                    ConversionRate = Math.Round(conversionRate, 2),
                    Revenue = 0 // You can implement this if you track revenue
                });
            }

            return activities.OrderBy(a => a.Week);
        }

        private async Task CreateLeadFromContextAsync(Conversation conversation, ChatContext context)
        {
            try
            {
                // Check if lead already exists with this email
                var existingLead = await _context.Leads
                    .FirstOrDefaultAsync(l => l.Email == context.UserEmail);

                if (existingLead == null)
                {
                    var lead = new Lead
                    {
                        FirstName = ExtractFirstName(context.UserName) ?? string.Empty, // Fixed: Handle null
                        LastName = ExtractLastName(context.UserName) ?? string.Empty,   // Fixed: Handle null
                        Email = context.UserEmail!,
                        Phone = context.UserPhone,

                        // Map chat context to lead fields
                        PreferredLocation = context.Location,
                        PropertyType = context.PropertyType,
                        Budget = context.MaxPrice, // Use max price as budget

                        // Lead metadata
                        Source = "Chat Widget",
                        Status = "New",
                        Notes = $"Interested in {context.PropertyType} in {context.Location}. Budget: ${context.MinPrice:N0} - ${context.MaxPrice:N0}",

                        // FIXED: ConversationId now accepts int? (parsed from conversation.Id)
                        ConversationId = conversation.Id,
                        UserId = conversation.UserId ?? string.Empty, // Add required UserId
                        CreatedAt = DateTime.UtcNow
                    };

                    _context.Leads.Add(lead);
                    _logger.LogInformation("Created new lead from chat conversation: {Email}", context.UserEmail);
                }
                else
                {
                    // Update existing lead with new conversation
                    // FIXED: ConversationId now accepts int? (parsed from conversation.Id)
                    existingLead.ConversationId = conversation.Id;
                    existingLead.Notes += $"\n\nNew chat conversation on {DateTime.UtcNow:yyyy-MM-dd}: Interested in {context.PropertyType} in {context.Location}";
                    existingLead.UpdatedAt = DateTime.UtcNow;

                    _logger.LogInformation("Updated existing lead with new conversation: {Email}", context.UserEmail);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating lead from chat context");
                // Don't throw - lead creation failure shouldn't break the chat
            }
        }

        private static string? ExtractFirstName(string? fullName)
        {
            if (string.IsNullOrEmpty(fullName)) return null;
            var parts = fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            return parts.Length > 0 ? parts[0] : null;
        }

        private static string? ExtractLastName(string? fullName)
        {
            if (string.IsNullOrEmpty(fullName)) return null;
            var parts = fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            return parts.Length > 1 ? string.Join(" ", parts.Skip(1)) : null;
        }

        private static decimal? CalculateCost(int? tokensUsed)
        {
            if (!tokensUsed.HasValue) return null;

            // GPT-4o-mini pricing: $0.15 per 1M input tokens, $0.60 per 1M output tokens
            // Simplified calculation assuming average
            const decimal costPer1000Tokens = 0.0004m;
            return (tokensUsed.Value / 1000m) * costPer1000Tokens;
        }
    }
}
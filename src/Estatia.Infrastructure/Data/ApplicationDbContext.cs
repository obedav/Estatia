


using Estatia.Domain.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Estatia.Infrastructure.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        public DbSet<Property> Properties { get; set; }
        public DbSet<Conversation> Conversations { get; set; }
        public DbSet<Lead> Leads { get; set; }
        public DbSet<Document> Documents { get; set; }

        public DbSet<ConversationMessage> ConversationMessages { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<ApplicationUser>(entity =>
            {
                entity.HasIndex(e => e.Email).IsUnique();
                entity.Property(e => e.FirstName).IsRequired();
                entity.Property(e => e.LastName).IsRequired();
            });

            builder.Entity<Property>(entity =>
            {
                entity.HasIndex(e => e.Status);
                entity.HasIndex(e => e.PropertyType);
                entity.HasIndex(e => e.City);
                entity.Property(e => e.Price).HasPrecision(18, 2);

                entity.HasOne(p => p.User)
                      .WithMany(u => u.Properties)
                      .HasForeignKey(p => p.UserId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            builder.Entity<Conversation>(entity =>
            {
                entity.HasIndex(e => e.SessionId);
                entity.HasIndex(e => e.CreatedAt);
                entity.HasIndex(e => e.IsLeadCaptured);

                entity.HasOne(c => c.User)
                      .WithMany(u => u.Conversations)
                      .HasForeignKey(c => c.UserId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            builder.Entity<Lead>(entity =>
            {
                entity.HasIndex(e => e.Email);
                entity.HasIndex(e => e.Status);
                entity.HasIndex(e => e.CreatedAt);
                entity.Property(e => e.Budget).HasPrecision(18, 2);

                entity.HasOne(l => l.User)
                      .WithMany()
                      .HasForeignKey(l => l.UserId)
                      .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(l => l.Conversation)
                      .WithOne(c => c.Lead)
                      .HasForeignKey<Lead>(l => l.ConversationId)
                      .OnDelete(DeleteBehavior.SetNull);
            });

            builder.Entity<Document>(entity =>
            {
                entity.HasIndex(e => e.Status);
                entity.HasIndex(e => e.FileType);
                entity.HasIndex(e => e.UploadedAt);

                entity.HasOne(d => d.User)
                      .WithMany(u => u.Documents)
                      .HasForeignKey(d => d.UserId)
                      .OnDelete(DeleteBehavior.Cascade);
            });
        }
    }
}
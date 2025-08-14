


using Estatia.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace Estatia.Infrastructure.Data
{
    public static class DatabaseSeeder
    {
        public static async Task SeedAsync(IServiceProvider serviceProvider)
        {
            using var scope = serviceProvider.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
            var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

            await SeedRolesAsync(roleManager);
            await SeedUsersAsync(userManager);
            await SeedPropertiesAsync(context, userManager);
        }

        private static async Task SeedRolesAsync(RoleManager<IdentityRole> roleManager)
        {
            var roles = new[] { "Admin", "Agent", "User" };

            foreach (var role in roles)
            {
                if (!await roleManager.RoleExistsAsync(role))
                {
                    await roleManager.CreateAsync(new IdentityRole(role));
                }
            }
        }

        private static async Task SeedUsersAsync(UserManager<ApplicationUser> userManager)
        {
            if (await userManager.FindByEmailAsync("admin@estatia.com") == null)
            {
                var adminUser = new ApplicationUser
                {
                    UserName = "admin@estatia.com",
                    Email = "admin@estatia.com",
                    FirstName = "Admin",
                    LastName = "User",
                    AgencyName = "Estatia Admin",
                    EmailConfirmed = true,
                    CreatedAt = DateTime.UtcNow
                };

                await userManager.CreateAsync(adminUser, "Admin123!");
                await userManager.AddToRoleAsync(adminUser, "Admin");
            }

            if (await userManager.FindByEmailAsync("demo@agent.com") == null)
            {
                var demoAgent = new ApplicationUser
                {
                    UserName = "demo@agent.com",
                    Email = "demo@agent.com",
                    FirstName = "Demo",
                    LastName = "Agent",
                    AgencyName = "Premier Realty",
                    Bio = "Experienced real estate agent specializing in residential properties",
                    EmailConfirmed = true,
                    CreatedAt = DateTime.UtcNow
                };

                await userManager.CreateAsync(demoAgent, "Demo123!");
                await userManager.AddToRoleAsync(demoAgent, "Agent");
            }
        }

        private static async Task SeedPropertiesAsync(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            if (context.Properties.Any()) return;

            var demoAgent = await userManager.FindByEmailAsync("demo@agent.com");
            if (demoAgent == null) return;

            var properties = new List<Property>
            {
                new Property
                {
                    Title = "Modern Downtown Condo",
                    Description = "Beautiful 2-bedroom condo in the heart of downtown with stunning city views",
                    Address = "123 Main Street, Unit 1205",
                    City = "New York",
                    State = "NY",
                    ZipCode = "10001",
                    Price = 850000,
                    PropertyType = "Condo",
                    Bedrooms = 2,
                    Bathrooms = 2,
                    SquareFeet = 1200,
                    YearBuilt = 2018,
                    Status = "Available",
                    Features = "Gym, Rooftop Terrace, Concierge, Parking",
                    UserId = demoAgent.Id
                },
                new Property
                {
                    Title = "Luxury Suburban Home",
                    Description = "Spacious 4-bedroom family home with large backyard and attached garage",
                    Address = "456 Oak Avenue",
                    City = "Westchester",
                    State = "NY",
                    ZipCode = "10583",
                    Price = 1250000,
                    PropertyType = "House",
                    Bedrooms = 4,
                    Bathrooms = 3,
                    SquareFeet = 2800,
                    LotSize = 8000,
                    YearBuilt = 2015,
                    Status = "Available",
                    Features = "Garage, Garden, Fireplace, Updated Kitchen",
                    UserId = demoAgent.Id
                }
            };

            context.Properties.AddRange(properties);
            await context.SaveChangesAsync();
        }
    }
}
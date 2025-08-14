namespace Estatia.Application.DTOs
{
    public class PropertyResponse
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public string Address { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
        public string State { get; set; } = string.Empty;
        public string ZipCode { get; set; } = string.Empty;
        public string PropertyType { get; set; } = string.Empty;
        public int Bedrooms { get; set; }
        public int Bathrooms { get; set; }
        public decimal SquareFootage { get; set; }
        public int? YearBuilt { get; set; }
        public string Status { get; set; } = string.Empty;
        public bool IsFeatured { get; set; }
        public bool IsActive { get; set; } = true; // Add this property
        public List<string> Images { get; set; } = new();
        public List<string> Features { get; set; } = new();
        public string UserId { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }

        // Computed properties for display
        public string FullAddress => $"{Address}, {City}, {State} {ZipCode}";
        public string Location => $"{City}, {State}";
        public string PriceFormatted => $"${Price:N0}";
        public string BedroomBathroomText => $"{Bedrooms}BR / {Bathrooms}BA";
    }
}
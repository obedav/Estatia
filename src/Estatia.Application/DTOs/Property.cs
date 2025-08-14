// Add these to your existing Property DTOs in Estatia.Application/DTOs folder

namespace Estatia.Application.DTOs
{
    public class PropertyListResponse
    {
        public List<PropertyResponse> Properties { get; set; } = new();
        public int TotalCount { get; set; }
        public int Page { get; set; }
        public int PageSize { get; set; }
        public int TotalPages { get; set; }
    }

    public class CreatePropertyRequest
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public string PropertyType { get; set; } = string.Empty; // "House", "Apartment", "Condo"
        public int Bedrooms { get; set; }
        public int Bathrooms { get; set; }
        public decimal SquareFootage { get; set; }
        public string Address { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
        public string State { get; set; } = string.Empty;
        public string ZipCode { get; set; } = string.Empty;
        public bool IsActive { get; set; } = true;
        public bool IsFeatured { get; set; } = false;
        public List<string> Features { get; set; } = new();
        public List<string> ImageUrls { get; set; } = new();
    }

    public class UpdatePropertyRequest : CreatePropertyRequest
    {
        // Inherits all properties from CreatePropertyRequest
    }

    // If PropertyStatsResponse doesn't exist, add it:
    public class PropertyStatsResponse
    {
        public int TotalProperties { get; set; }
        public int ActiveProperties { get; set; }
        public int FeaturedProperties { get; set; }
        public decimal AveragePrice { get; set; }
        public string MostPopularPropertyType { get; set; } = string.Empty;
        public string MostPopularCity { get; set; } = string.Empty;
        public int PropertiesAddedThisMonth { get; set; }
        public decimal PriceGrowthPercentage { get; set; }
    }

    // If PropertySearchCriteria doesn't exist, add it:
    public class PropertySearchCriteria
    {
        public string? SearchTerm { get; set; }
        public decimal? MinPrice { get; set; }
        public decimal? MaxPrice { get; set; }
        public string? PropertyType { get; set; }
        public int? MinBedrooms { get; set; }
        public int? MaxBedrooms { get; set; }
        public int? MinBathrooms { get; set; }
        public int? MaxBathrooms { get; set; }
        public string? City { get; set; }
        public string? State { get; set; }
        public decimal? MinSquareFootage { get; set; }
        public decimal? MaxSquareFootage { get; set; }
        public bool? IsActive { get; set; }
        public bool? IsFeatured { get; set; }
        public string? SortBy { get; set; } // "price", "date", "bedrooms", "bathrooms"
        public string? SortOrder { get; set; } // "asc", "desc"
    }
}
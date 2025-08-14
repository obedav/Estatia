using System.ComponentModel.DataAnnotations;

namespace Estatia.Application.DTOs
{
    public class PropertyUploadRequest
    {
        [Required(ErrorMessage = "Title is required")]
        [StringLength(200, ErrorMessage = "Title cannot exceed 200 characters")]
        public string Title { get; set; } = string.Empty;

        [Required(ErrorMessage = "Description is required")]
        [StringLength(2000, ErrorMessage = "Description cannot exceed 2000 characters")]
        public string Description { get; set; } = string.Empty;

        [Required(ErrorMessage = "Price is required")]
        [Range(0.01, double.MaxValue, ErrorMessage = "Price must be greater than 0")]
        public decimal Price { get; set; }

        [Required(ErrorMessage = "Address is required")]
        [StringLength(300, ErrorMessage = "Address cannot exceed 300 characters")]
        public string Address { get; set; } = string.Empty;

        [Required(ErrorMessage = "City is required")]
        [StringLength(100, ErrorMessage = "City cannot exceed 100 characters")]
        public string City { get; set; } = string.Empty;

        [Required(ErrorMessage = "State is required")]
        [StringLength(50, ErrorMessage = "State cannot exceed 50 characters")]
        public string State { get; set; } = string.Empty;

        [Required(ErrorMessage = "Zip Code is required")]
        [StringLength(10, ErrorMessage = "Zip Code cannot exceed 10 characters")]
        [RegularExpression(@"^\d{5}(-\d{4})?$", ErrorMessage = "Invalid Zip Code format")]
        public string ZipCode { get; set; } = string.Empty;

        [Required(ErrorMessage = "Property Type is required")]
        [StringLength(50, ErrorMessage = "Property Type cannot exceed 50 characters")]
        public string PropertyType { get; set; } = string.Empty;

        [Required(ErrorMessage = "Number of bedrooms is required")]
        [Range(0, 20, ErrorMessage = "Bedrooms must be between 0 and 20")]
        public int Bedrooms { get; set; }

        [Required(ErrorMessage = "Number of bathrooms is required")]
        [Range(0, 20, ErrorMessage = "Bathrooms must be between 0 and 20")]
        public int Bathrooms { get; set; }

        [Required(ErrorMessage = "Square footage is required")]
        [Range(1, double.MaxValue, ErrorMessage = "Square footage must be greater than 0")]
        public decimal SquareFootage { get; set; }

        [Range(1800, 2030, ErrorMessage = "Year built must be between 1800 and 2030")]
        public int? YearBuilt { get; set; }

        [Required(ErrorMessage = "Status is required")]
        [StringLength(20, ErrorMessage = "Status cannot exceed 20 characters")]
        public string Status { get; set; } = "Available";

        public bool IsFeatured { get; set; } = false;

        public List<string> Images { get; set; } = new();

        public List<string> Features { get; set; } = new();

        // Optional: User ID (can be set from JWT token)
        public string? UserId { get; set; }

        public string Location { get; set; } = string.Empty;
    }
}
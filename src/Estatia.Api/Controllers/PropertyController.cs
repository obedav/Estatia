using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Estatia.Application.DTOs;
using Estatia.Application.Interfaces;

namespace Estatia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class PropertyController : ControllerBase
    {
        private readonly IPropertyApiService _propertyApiService;
        private readonly ILogger<PropertyController> _logger;

        public PropertyController(
            IPropertyApiService propertyApiService,
            ILogger<PropertyController> logger)
        {
            _propertyApiService = propertyApiService;
            _logger = logger;
        }

        /// <summary>
        /// Get all properties with filtering, sorting, and pagination
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<PropertyListResponse>> GetProperties(
            [FromQuery] PropertySearchCriteria? criteria = null,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 20)
        {
            try
            {
                var properties = await _propertyApiService.GetPropertiesAsync(criteria, page, pageSize);
                return Ok(properties);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting properties");
                return StatusCode(500, "An error occurred while retrieving properties");
            }
        }

        /// <summary>
        /// Get property by ID
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<PropertyResponse>> GetProperty(int id)
        {
            try
            {
                var property = await _propertyApiService.GetPropertyByIdAsync(id);

                if (property == null)
                {
                    return NotFound($"Property with ID {id} not found");
                }

                return Ok(property);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting property {PropertyId}", id);
                return StatusCode(500, "An error occurred while retrieving the property");
            }
        }

        /// <summary>
        /// Create new property
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<PropertyResponse>> CreateProperty([FromBody] CreatePropertyRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var property = await _propertyApiService.CreatePropertyAsync(request);
                return CreatedAtAction(nameof(GetProperty), new { id = property.Id }, property);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating property");
                return StatusCode(500, "An error occurred while creating the property");
            }
        }

        /// <summary>
        /// Update existing property
        /// </summary>
        [HttpPut("{id}")]
        public async Task<ActionResult<PropertyResponse>> UpdateProperty(int id, [FromBody] UpdatePropertyRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var property = await _propertyApiService.UpdatePropertyAsync(id, request);

                if (property == null)
                {
                    return NotFound($"Property with ID {id} not found");
                }

                return Ok(property);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating property {PropertyId}", id);
                return StatusCode(500, "An error occurred while updating the property");
            }
        }

        /// <summary>
        /// Delete property
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteProperty(int id)
        {
            try
            {
                var success = await _propertyApiService.DeletePropertyAsync(id);

                if (!success)
                {
                    return NotFound($"Property with ID {id} not found");
                }

                return Ok(new { message = "Property deleted successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting property {PropertyId}", id);
                return StatusCode(500, "An error occurred while deleting the property");
            }
        }

        /// <summary>
        /// Get property statistics
        /// </summary>
        [HttpGet("stats")]
        public async Task<ActionResult<PropertyStatsResponse>> GetPropertyStats()
        {
            try
            {
                var stats = await _propertyApiService.GetPropertyStatsAsync();
                return Ok(stats);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting property statistics");
                return StatusCode(500, "An error occurred while retrieving property statistics");
            }
        }

        /// <summary>
        /// Search properties (public endpoint for chat integration)
        /// </summary>
        [HttpPost("search")]
        [AllowAnonymous]
        public async Task<ActionResult<IEnumerable<PropertyResponse>>> SearchProperties([FromBody] PropertySearchCriteria criteria)
        {
            try
            {
                var properties = await _propertyApiService.SearchPropertiesAsync(criteria);
                return Ok(properties);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error searching properties");
                return StatusCode(500, "An error occurred while searching properties");
            }
        }

        /// <summary>
        /// Get featured properties (public endpoint)
        /// </summary>
        [HttpGet("featured")]
        [AllowAnonymous]
        public async Task<ActionResult<IEnumerable<PropertyResponse>>> GetFeaturedProperties([FromQuery] int count = 6)
        {
            try
            {
                var properties = await _propertyApiService.GetFeaturedPropertiesAsync(count);
                return Ok(properties);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting featured properties");
                return StatusCode(500, "An error occurred while retrieving featured properties");
            }
        }

        /// <summary>
        /// Upload property images
        /// </summary>
        [HttpPost("{id}/images")]
        public async Task<ActionResult> UploadPropertyImages(int id, [FromForm] IFormFileCollection images)
        {
            try
            {
                if (images == null || images.Count == 0)
                {
                    return BadRequest("No images provided");
                }

                // Convert IFormFileCollection to the format expected by the service
                var imageList = new List<(Stream stream, string fileName)>();
                foreach (var image in images)
                {
                    if (image.Length > 0)
                    {
                        imageList.Add((image.OpenReadStream(), image.FileName));
                    }
                }

                var uploadedImages = await _propertyApiService.UploadPropertyImagesAsync(images);
                return Ok(new { message = "Images uploaded successfully", images = uploadedImages });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error uploading images for property {PropertyId}", id);
                return StatusCode(500, "An error occurred while uploading images");
            }
        }

        /// <summary>
        /// Get property images
        /// </summary>
        [HttpGet("{id}/images")]
        public async Task<ActionResult<IEnumerable<string>>> GetPropertyImages(int id)
        {
            try
            {
                var images = await _propertyApiService.GetPropertyImagesAsync(id);
                return Ok(images);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting images for property {PropertyId}", id);
                return StatusCode(500, "An error occurred while retrieving property images");
            }
        }
    }
}
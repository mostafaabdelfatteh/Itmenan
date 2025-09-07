using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Itmenan.API.Models
{
    public class LabResult
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string LabTestId { get; set; } = string.Empty;

        [Required]
        [MaxLength(255)]
        public string Parameter { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Value { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string Unit { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string NormalRange { get; set; } = string.Empty;

        [Required]
        [MaxLength(20)]
        public string Status { get; set; } = "normal"; // normal, high, low, critical

        [Required]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        [ForeignKey("LabTestId")]
        public virtual LabTest LabTest { get; set; } = null!;
    }
}


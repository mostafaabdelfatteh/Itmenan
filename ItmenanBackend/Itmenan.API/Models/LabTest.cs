using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Itmenan.API.Models
{
    public class LabTest
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string UserId { get; set; } = string.Empty;

        [Required]
        [MaxLength(255)]
        public string TestName { get; set; } = string.Empty;

        [Required]
        public DateTime TestDate { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }

        [MaxLength(255)]
        public string? LabName { get; set; }

        [MaxLength(255)]
        public string? DoctorName { get; set; }

        public string? ImageUrl { get; set; }

        [Required]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        [ForeignKey("UserId")]
        public virtual User User { get; set; } = null!;

        public virtual ICollection<LabResult> Results { get; set; } = new List<LabResult>();
    }
}


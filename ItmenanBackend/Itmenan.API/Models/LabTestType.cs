using System.ComponentModel.DataAnnotations;

namespace Itmenan.API.Models
{
    public class LabTestType
    {
        [Key]
        public string Id { get; set; } = string.Empty;

        [Required]
        [MaxLength(255)]
        public string ArabicName { get; set; } = string.Empty;

        [Required]
        [MaxLength(255)]
        public string EnglishName { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string Abbreviation { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Category { get; set; } = string.Empty;

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}


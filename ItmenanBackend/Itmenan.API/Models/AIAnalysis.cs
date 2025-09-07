using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Itmenan.API.Models
{
    public class AIAnalysis
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string LabTestId { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string OverallHealth { get; set; } = string.Empty; // excellent, good, fair, poor

        public string RiskFactors { get; set; } = string.Empty; // JSON array

        public string Recommendations { get; set; } = string.Empty; // JSON array

        public string UrgentAlerts { get; set; } = string.Empty; // JSON array

        [MaxLength(1000)]
        public string TrendAnalysis { get; set; } = string.Empty;

        [Required]
        public double Confidence { get; set; }

        [Required]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        [ForeignKey("LabTestId")]
        public virtual LabTest LabTest { get; set; } = null!;
    }
}


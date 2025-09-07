using System.ComponentModel.DataAnnotations;

namespace Itmenan.API.DTOs
{
    public class LabTestDto
    {
        public string Id { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string TestName { get; set; } = string.Empty;
        public DateTime TestDate { get; set; }
        public string? Notes { get; set; }
        public string? LabName { get; set; }
        public string? DoctorName { get; set; }
        public string? ImageUrl { get; set; }
        public DateTime CreatedAt { get; set; }
        public List<LabResultDto> Results { get; set; } = new();
    }

    public class CreateLabTestDto
    {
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
        public List<CreateLabResultDto> Results { get; set; } = new();
    }

    public class UpdateLabTestDto
    {
        [MaxLength(255)]
        public string? TestName { get; set; }

        public DateTime? TestDate { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }

        [MaxLength(255)]
        public string? LabName { get; set; }

        [MaxLength(255)]
        public string? DoctorName { get; set; }

        public string? ImageUrl { get; set; }

        public List<CreateLabResultDto>? Results { get; set; }
    }

    public class LabResultDto
    {
        public string Id { get; set; } = string.Empty;
        public string LabTestId { get; set; } = string.Empty;
        public string Parameter { get; set; } = string.Empty;
        public string Value { get; set; } = string.Empty;
        public string Unit { get; set; } = string.Empty;
        public string NormalRange { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }

    public class CreateLabResultDto
    {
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
        public string Status { get; set; } = "normal";
    }

    public class LabTestComparisonDto
    {
        public LabTestDto Test1 { get; set; } = new();
        public LabTestDto Test2 { get; set; } = new();
        public List<ParameterDifferenceDto> Differences { get; set; } = new();
    }

    public class ParameterDifferenceDto
    {
        public string Parameter { get; set; } = string.Empty;
        public string Value1 { get; set; } = string.Empty;
        public string Value2 { get; set; } = string.Empty;
        public string Change { get; set; } = string.Empty; // increased, decreased, same
        public double? PercentageChange { get; set; }
    }
}


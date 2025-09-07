namespace Itmenan.API.DTOs
{
    public class AIAnalysisDto
    {
        public string Id { get; set; } = string.Empty;
        public string LabTestId { get; set; } = string.Empty;
        public string OverallHealth { get; set; } = string.Empty;
        public List<string> RiskFactors { get; set; } = new();
        public List<string> Recommendations { get; set; } = new();
        public List<string> UrgentAlerts { get; set; } = new();
        public string TrendAnalysis { get; set; } = string.Empty;
        public double Confidence { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class HealthPredictionDto
    {
        public double DiabetesRisk { get; set; }
        public double HeartDiseaseRisk { get; set; }
        public double KidneyDiseaseRisk { get; set; }
        public double LiverDiseaseRisk { get; set; }
        public List<string> Recommendations { get; set; } = new();
        public string RiskLevel { get; set; } = string.Empty; // low, medium, high
    }

    public class ImageAnalysisDto
    {
        public string DetectedText { get; set; } = string.Empty;
        public List<LabResultDto> ExtractedValues { get; set; } = new();
        public double Confidence { get; set; }
        public List<string> Suggestions { get; set; } = new();
    }

    public class ChatMessageDto
    {
        public string Id { get; set; } = string.Empty;
        public string Text { get; set; } = string.Empty;
        public bool IsUser { get; set; }
        public DateTime Timestamp { get; set; }
    }

    public class ChatRequestDto
    {
        public string Message { get; set; } = string.Empty;
        public string? Context { get; set; }
    }
}


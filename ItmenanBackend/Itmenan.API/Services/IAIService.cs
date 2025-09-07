using Itmenan.API.DTOs;

namespace Itmenan.API.Services
{
    public interface IAIService
    {
        Task<AIAnalysisDto> AnalyzeLabResultsAsync(string labTestId, string userId);
        Task<HealthPredictionDto> PredictHealthRisksAsync(string userId);
        Task<ImageAnalysisDto> AnalyzeLabImageAsync(string imageUrl);
        Task<ChatMessageDto> ProcessChatMessageAsync(string message, string? context, string userId);
        Task<List<ChatMessageDto>> GetChatHistoryAsync(string userId);
    }
}


using Itmenan.API.DTOs;

namespace Itmenan.API.Services
{
    public interface ILabTestService
    {
        Task<LabTestDto> CreateLabTestAsync(string userId, CreateLabTestDto createLabTestDto);
        Task<LabTestDto?> GetLabTestByIdAsync(string id, string userId);
        Task<List<LabTestDto>> GetUserLabTestsAsync(string userId);
        Task<LabTestDto> UpdateLabTestAsync(string id, string userId, UpdateLabTestDto updateLabTestDto);
        Task<bool> DeleteLabTestAsync(string id, string userId);
        Task<LabTestComparisonDto> CompareLabTestsAsync(string test1Id, string test2Id, string userId);
        Task<List<LabTestTypeDto>> GetLabTestTypesAsync();
        Task<List<LabTestTypeDto>> GetLabTestTypesByCategoryAsync(string category);
    }

    public class LabTestTypeDto
    {
        public string Id { get; set; } = string.Empty;
        public string ArabicName { get; set; } = string.Empty;
        public string EnglishName { get; set; } = string.Empty;
        public string Abbreviation { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
    }
}


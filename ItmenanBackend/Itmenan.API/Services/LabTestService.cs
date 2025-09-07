using Itmenan.API.Data;
using Itmenan.API.DTOs;
using Itmenan.API.Models;
using Microsoft.EntityFrameworkCore;

namespace Itmenan.API.Services
{
    public class LabTestService : ILabTestService
    {
        private readonly ItmenanDbContext _context;

        public LabTestService(ItmenanDbContext context)
        {
            _context = context;
        }

        public async Task<LabTestDto> CreateLabTestAsync(string userId, CreateLabTestDto createLabTestDto)
        {
            var labTest = new LabTest
            {
                UserId = userId,
                TestName = createLabTestDto.TestName,
                TestDate = createLabTestDto.TestDate,
                Notes = createLabTestDto.Notes,
                LabName = createLabTestDto.LabName,
                DoctorName = createLabTestDto.DoctorName,
                ImageUrl = createLabTestDto.ImageUrl,
                CreatedAt = DateTime.UtcNow
            };

            _context.LabTests.Add(labTest);
            await _context.SaveChangesAsync();

            // Add results
            foreach (var resultDto in createLabTestDto.Results)
            {
                var result = new LabResult
                {
                    LabTestId = labTest.Id,
                    Parameter = resultDto.Parameter,
                    Value = resultDto.Value,
                    Unit = resultDto.Unit,
                    NormalRange = resultDto.NormalRange,
                    Status = resultDto.Status,
                    CreatedAt = DateTime.UtcNow
                };

                _context.LabResults.Add(result);
            }

            await _context.SaveChangesAsync();

            return await GetLabTestByIdAsync(labTest.Id, userId) ?? new LabTestDto();
        }

        public async Task<LabTestDto?> GetLabTestByIdAsync(string id, string userId)
        {
            var labTest = await _context.LabTests
                .Include(lt => lt.Results)
                .FirstOrDefaultAsync(lt => lt.Id == id && lt.UserId == userId);

            if (labTest == null) return null;

            return new LabTestDto
            {
                Id = labTest.Id,
                UserId = labTest.UserId,
                TestName = labTest.TestName,
                TestDate = labTest.TestDate,
                Notes = labTest.Notes,
                LabName = labTest.LabName,
                DoctorName = labTest.DoctorName,
                ImageUrl = labTest.ImageUrl,
                CreatedAt = labTest.CreatedAt,
                Results = labTest.Results.Select(r => new LabResultDto
                {
                    Id = r.Id,
                    LabTestId = r.LabTestId,
                    Parameter = r.Parameter,
                    Value = r.Value,
                    Unit = r.Unit,
                    NormalRange = r.NormalRange,
                    Status = r.Status,
                    CreatedAt = r.CreatedAt
                }).ToList()
            };
        }

        public async Task<List<LabTestDto>> GetUserLabTestsAsync(string userId)
        {
            var labTests = await _context.LabTests
                .Include(lt => lt.Results)
                .Where(lt => lt.UserId == userId)
                .OrderByDescending(lt => lt.TestDate)
                .ToListAsync();

            return labTests.Select(lt => new LabTestDto
            {
                Id = lt.Id,
                UserId = lt.UserId,
                TestName = lt.TestName,
                TestDate = lt.TestDate,
                Notes = lt.Notes,
                LabName = lt.LabName,
                DoctorName = lt.DoctorName,
                ImageUrl = lt.ImageUrl,
                CreatedAt = lt.CreatedAt,
                Results = lt.Results.Select(r => new LabResultDto
                {
                    Id = r.Id,
                    LabTestId = r.LabTestId,
                    Parameter = r.Parameter,
                    Value = r.Value,
                    Unit = r.Unit,
                    NormalRange = r.NormalRange,
                    Status = r.Status,
                    CreatedAt = r.CreatedAt
                }).ToList()
            }).ToList();
        }

        public async Task<LabTestDto> UpdateLabTestAsync(string id, string userId, UpdateLabTestDto updateLabTestDto)
        {
            var labTest = await _context.LabTests
                .FirstOrDefaultAsync(lt => lt.Id == id && lt.UserId == userId);

            if (labTest == null)
            {
                throw new ArgumentException("Lab test not found");
            }

            // Update lab test properties
            if (!string.IsNullOrEmpty(updateLabTestDto.TestName))
                labTest.TestName = updateLabTestDto.TestName;

            if (updateLabTestDto.TestDate.HasValue)
                labTest.TestDate = updateLabTestDto.TestDate.Value;

            if (updateLabTestDto.Notes != null)
                labTest.Notes = updateLabTestDto.Notes;

            if (updateLabTestDto.LabName != null)
                labTest.LabName = updateLabTestDto.LabName;

            if (updateLabTestDto.DoctorName != null)
                labTest.DoctorName = updateLabTestDto.DoctorName;

            if (updateLabTestDto.ImageUrl != null)
                labTest.ImageUrl = updateLabTestDto.ImageUrl;

            labTest.UpdatedAt = DateTime.UtcNow;

            // Update results if provided
            if (updateLabTestDto.Results != null)
            {
                // Remove existing results
                var existingResults = await _context.LabResults
                    .Where(lr => lr.LabTestId == id)
                    .ToListAsync();

                _context.LabResults.RemoveRange(existingResults);

                // Add new results
                foreach (var resultDto in updateLabTestDto.Results)
                {
                    var result = new LabResult
                    {
                        LabTestId = labTest.Id,
                        Parameter = resultDto.Parameter,
                        Value = resultDto.Value,
                        Unit = resultDto.Unit,
                        NormalRange = resultDto.NormalRange,
                        Status = resultDto.Status,
                        CreatedAt = DateTime.UtcNow
                    };

                    _context.LabResults.Add(result);
                }
            }

            await _context.SaveChangesAsync();

            return await GetLabTestByIdAsync(id, userId) ?? new LabTestDto();
        }

        public async Task<bool> DeleteLabTestAsync(string id, string userId)
        {
            var labTest = await _context.LabTests
                .FirstOrDefaultAsync(lt => lt.Id == id && lt.UserId == userId);

            if (labTest == null) return false;

            _context.LabTests.Remove(labTest);
            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<LabTestComparisonDto> CompareLabTestsAsync(string test1Id, string test2Id, string userId)
        {
            var test1 = await GetLabTestByIdAsync(test1Id, userId);
            var test2 = await GetLabTestByIdAsync(test2Id, userId);

            if (test1 == null || test2 == null)
            {
                throw new ArgumentException("One or both lab tests not found");
            }

            var differences = new List<ParameterDifferenceDto>();

            // Compare parameters
            var allParameters = test1.Results.Select(r => r.Parameter)
                .Union(test2.Results.Select(r => r.Parameter))
                .Distinct();

            foreach (var parameter in allParameters)
            {
                var result1 = test1.Results.FirstOrDefault(r => r.Parameter == parameter);
                var result2 = test2.Results.FirstOrDefault(r => r.Parameter == parameter);

                if (result1 != null && result2 != null)
                {
                    // Try to parse numeric values
                    if (double.TryParse(result1.Value, out double value1) && 
                        double.TryParse(result2.Value, out double value2))
                    {
                        var change = value2 > value1 ? "increased" : 
                                   value2 < value1 ? "decreased" : "same";
                        
                        var percentageChange = value1 != 0 ? 
                            ((value2 - value1) / value1) * 100 : 0;

                        differences.Add(new ParameterDifferenceDto
                        {
                            Parameter = parameter,
                            Value1 = result1.Value,
                            Value2 = result2.Value,
                            Change = change,
                            PercentageChange = Math.Round(percentageChange, 2)
                        });
                    }
                    else
                    {
                        // String comparison
                        var change = result2.Value != result1.Value ? "changed" : "same";
                        
                        differences.Add(new ParameterDifferenceDto
                        {
                            Parameter = parameter,
                            Value1 = result1.Value,
                            Value2 = result2.Value,
                            Change = change
                        });
                    }
                }
            }

            return new LabTestComparisonDto
            {
                Test1 = test1,
                Test2 = test2,
                Differences = differences
            };
        }

        public async Task<List<LabTestTypeDto>> GetLabTestTypesAsync()
        {
            var types = await _context.LabTestTypes
                .Where(lt => lt.IsActive)
                .OrderBy(lt => lt.Category)
                .ThenBy(lt => lt.ArabicName)
                .ToListAsync();

            return types.Select(lt => new LabTestTypeDto
            {
                Id = lt.Id,
                ArabicName = lt.ArabicName,
                EnglishName = lt.EnglishName,
                Abbreviation = lt.Abbreviation,
                Category = lt.Category
            }).ToList();
        }

        public async Task<List<LabTestTypeDto>> GetLabTestTypesByCategoryAsync(string category)
        {
            var types = await _context.LabTestTypes
                .Where(lt => lt.IsActive && lt.Category == category)
                .OrderBy(lt => lt.ArabicName)
                .ToListAsync();

            return types.Select(lt => new LabTestTypeDto
            {
                Id = lt.Id,
                ArabicName = lt.ArabicName,
                EnglishName = lt.EnglishName,
                Abbreviation = lt.Abbreviation,
                Category = lt.Category
            }).ToList();
        }
    }
}


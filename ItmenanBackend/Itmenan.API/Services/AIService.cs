using Itmenan.API.Data;
using Itmenan.API.DTOs;
using Itmenan.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace Itmenan.API.Services
{
    public class AIService : IAIService
    {
        private readonly ItmenanDbContext _context;

        public AIService(ItmenanDbContext context)
        {
            _context = context;
        }

        public async Task<AIAnalysisDto> AnalyzeLabResultsAsync(string labTestId, string userId)
        {
            var labTest = await _context.LabTests
                .Include(lt => lt.Results)
                .FirstOrDefaultAsync(lt => lt.Id == labTestId && lt.UserId == userId);

            if (labTest == null)
            {
                throw new ArgumentException("Lab test not found");
            }

            // Simulate AI analysis (in real implementation, this would call an AI service)
            await Task.Delay(2000); // Simulate processing time

            var abnormalResults = labTest.Results.Where(r => r.Status != "normal").ToList();
            var criticalResults = labTest.Results.Where(r => r.Status == "critical").ToList();

            var overallHealth = criticalResults.Any() ? "poor" :
                               abnormalResults.Count > 3 ? "fair" :
                               abnormalResults.Any() ? "good" : "excellent";

            var riskFactors = new List<string>();
            var recommendations = new List<string>();
            var urgentAlerts = new List<string>();

            // Analyze specific parameters
            foreach (var result in labTest.Results)
            {
                if (result.Status == "high")
                {
                    switch (result.Parameter.ToLower())
                    {
                        case "glucose":
                        case "sugar":
                            riskFactors.Add("مستوى السكر مرتفع");
                            recommendations.Add("تجنب السكريات والكربوهيدرات البسيطة");
                            break;
                        case "cholesterol":
                            riskFactors.Add("الكوليسترول مرتفع");
                            recommendations.Add("اتباع نظام غذائي قليل الدهون");
                            break;
                        case "testosterone":
                            riskFactors.Add("هرمون التستوستيرون مرتفع");
                            recommendations.Add("مراجعة طبيب الغدد الصماء");
                            break;
                        case "cortisol":
                            riskFactors.Add("هرمون الكورتيزول مرتفع");
                            recommendations.Add("تقليل التوتر وممارسة الرياضة");
                            break;
                    }
                }
                else if (result.Status == "low")
                {
                    switch (result.Parameter.ToLower())
                    {
                        case "hemoglobin":
                            riskFactors.Add("الهيموجلوبين منخفض");
                            recommendations.Add("تناول الأطعمة الغنية بالحديد");
                            break;
                        case "vitamin d":
                            riskFactors.Add("فيتامين د منخفض");
                            recommendations.Add("التعرض لأشعة الشمس وتناول مكملات فيتامين د");
                            break;
                    }
                }
                else if (result.Status == "critical")
                {
                    urgentAlerts.Add($"نتيجة حرجة: {result.Parameter} - {result.Value} {result.Unit}");
                }
            }

            if (criticalResults.Any())
            {
                urgentAlerts.Add("يوجد نتائج حرجة تحتاج مراجعة طبية فورية");
            }

            var trendAnalysis = "تحليل الاتجاهات يتطلب مقارنة مع تحاليل سابقة";

            var analysis = new AIAnalysis
            {
                LabTestId = labTestId,
                OverallHealth = overallHealth,
                RiskFactors = JsonSerializer.Serialize(riskFactors),
                Recommendations = JsonSerializer.Serialize(recommendations),
                UrgentAlerts = JsonSerializer.Serialize(urgentAlerts),
                TrendAnalysis = trendAnalysis,
                Confidence = 0.85,
                CreatedAt = DateTime.UtcNow
            };

            _context.AIAnalyses.Add(analysis);
            await _context.SaveChangesAsync();

            return new AIAnalysisDto
            {
                Id = analysis.Id,
                LabTestId = analysis.LabTestId,
                OverallHealth = analysis.OverallHealth,
                RiskFactors = riskFactors,
                Recommendations = recommendations,
                UrgentAlerts = urgentAlerts,
                TrendAnalysis = analysis.TrendAnalysis,
                Confidence = analysis.Confidence,
                CreatedAt = analysis.CreatedAt
            };
        }

        public async Task<HealthPredictionDto> PredictHealthRisksAsync(string userId)
        {
            // Get user's recent lab tests
            var recentTests = await _context.LabTests
                .Include(lt => lt.Results)
                .Where(lt => lt.UserId == userId && lt.TestDate >= DateTime.UtcNow.AddMonths(-6))
                .OrderByDescending(lt => lt.TestDate)
                .Take(5)
                .ToListAsync();

            if (!recentTests.Any())
            {
                return new HealthPredictionDto
                {
                    DiabetesRisk = 10,
                    HeartDiseaseRisk = 8,
                    KidneyDiseaseRisk = 5,
                    LiverDiseaseRisk = 3,
                    Recommendations = new List<string> { "إجراء فحوصات دورية للحصول على توقع دقيق" },
                    RiskLevel = "low"
                };
            }

            // Simulate risk calculation based on lab results
            var diabetesRisk = CalculateDiabetesRisk(recentTests);
            var heartDiseaseRisk = CalculateHeartDiseaseRisk(recentTests);
            var kidneyDiseaseRisk = CalculateKidneyDiseaseRisk(recentTests);
            var liverDiseaseRisk = CalculateLiverDiseaseRisk(recentTests);

            var maxRisk = Math.Max(Math.Max(diabetesRisk, heartDiseaseRisk), 
                                 Math.Max(kidneyDiseaseRisk, liverDiseaseRisk));

            var riskLevel = maxRisk > 60 ? "high" : maxRisk > 30 ? "medium" : "low";

            var recommendations = GenerateRiskRecommendations(diabetesRisk, heartDiseaseRisk, 
                                                           kidneyDiseaseRisk, liverDiseaseRisk);

            return new HealthPredictionDto
            {
                DiabetesRisk = diabetesRisk,
                HeartDiseaseRisk = heartDiseaseRisk,
                KidneyDiseaseRisk = kidneyDiseaseRisk,
                LiverDiseaseRisk = liverDiseaseRisk,
                Recommendations = recommendations,
                RiskLevel = riskLevel
            };
        }

        public async Task<ImageAnalysisDto> AnalyzeLabImageAsync(string imageUrl)
        {
            // Simulate image analysis (in real implementation, this would use OCR/AI)
            await Task.Delay(3000);

            return new ImageAnalysisDto
            {
                DetectedText = "Complete Blood Count\nHemoglobin: 14.5 g/dL\nHematocrit: 42.3%\nWBC: 7500 /μL",
                ExtractedValues = new List<LabResultDto>
                {
                    new() { Parameter = "الهيموجلوبين", Value = "14.5", Unit = "g/dL", NormalRange = "12-16", Status = "normal" },
                    new() { Parameter = "الهيماتوكريت", Value = "42.3", Unit = "%", NormalRange = "36-46", Status = "normal" }
                },
                Confidence = 0.88,
                Suggestions = new List<string> { "تم استخراج النتائج بنجاح", "جميع القيم في المعدل الطبيعي" }
            };
        }

        public async Task<ChatMessageDto> ProcessChatMessageAsync(string message, string? context, string userId)
        {
            // Simulate AI chat processing
            await Task.Delay(1000);

            var response = GenerateChatResponse(message, context);

            return new ChatMessageDto
            {
                Id = Guid.NewGuid().ToString(),
                Text = response,
                IsUser = false,
                Timestamp = DateTime.UtcNow
            };
        }

        public async Task<List<ChatMessageDto>> GetChatHistoryAsync(string userId)
        {
            // In a real implementation, this would retrieve from a chat history table
            await Task.Delay(500);

            return new List<ChatMessageDto>
            {
                new() { Id = "1", Text = "مرحباً! كيف يمكنني مساعدتك اليوم؟", IsUser = false, Timestamp = DateTime.UtcNow.AddMinutes(-10) }
            };
        }

        private double CalculateDiabetesRisk(List<LabTest> tests)
        {
            var glucoseResults = tests.SelectMany(t => t.Results)
                .Where(r => r.Parameter.ToLower().Contains("glucose") || r.Parameter.ToLower().Contains("sugar"))
                .ToList();

            if (!glucoseResults.Any()) return 15;

            var avgGlucose = glucoseResults.Average(r => double.TryParse(r.Value, out double val) ? val : 0);
            return avgGlucose > 126 ? 75 : avgGlucose > 100 ? 45 : 15;
        }

        private double CalculateHeartDiseaseRisk(List<LabTest> tests)
        {
            var cholesterolResults = tests.SelectMany(t => t.Results)
                .Where(r => r.Parameter.ToLower().Contains("cholesterol"))
                .ToList();

            if (!cholesterolResults.Any()) return 10;

            var avgCholesterol = cholesterolResults.Average(r => double.TryParse(r.Value, out double val) ? val : 0);
            return avgCholesterol > 240 ? 60 : avgCholesterol > 200 ? 30 : 10;
        }

        private double CalculateKidneyDiseaseRisk(List<LabTest> tests)
        {
            var creatinineResults = tests.SelectMany(t => t.Results)
                .Where(r => r.Parameter.ToLower().Contains("creatinine"))
                .ToList();

            if (!creatinineResults.Any()) return 8;

            var avgCreatinine = creatinineResults.Average(r => double.TryParse(r.Value, out double val) ? val : 0);
            return avgCreatinine > 1.4 ? 50 : avgCreatinine > 1.2 ? 25 : 8;
        }

        private double CalculateLiverDiseaseRisk(List<LabTest> tests)
        {
            var altResults = tests.SelectMany(t => t.Results)
                .Where(r => r.Parameter.ToLower().Contains("alt"))
                .ToList();

            if (!altResults.Any()) return 5;

            var avgAlt = altResults.Average(r => double.TryParse(r.Value, out double val) ? val : 0);
            return avgAlt > 56 ? 40 : avgAlt > 40 ? 20 : 5;
        }

        private List<string> GenerateRiskRecommendations(double diabetes, double heart, double kidney, double liver)
        {
            var recommendations = new List<string>();

            if (diabetes > 50)
                recommendations.Add("مراقبة مستوى السكر بانتظام واتباع نظام غذائي صحي");

            if (heart > 40)
                recommendations.Add("تقليل الدهون المشبعة وممارسة الرياضة بانتظام");

            if (kidney > 30)
                recommendations.Add("شرب الماء بكميات كافية وتجنب الأطعمة عالية الصوديوم");

            if (liver > 25)
                recommendations.Add("تجنب الكحول والأطعمة الدهنية");

            if (!recommendations.Any())
                recommendations.Add("الحفاظ على نمط حياة صحي وإجراء فحوصات دورية");

            return recommendations;
        }

        private string GenerateChatResponse(string message, string? context)
        {
            var lowerMessage = message.ToLower();

            if (lowerMessage.Contains("سكر") || lowerMessage.Contains("glucose"))
            {
                return "السكر في الدم الطبيعي يتراوح بين 70-100 مجم/ديسيلتر عند الصيام. إذا كان مرتفعاً، يُنصح بتجنب السكريات والكربوهيدرات البسيطة وممارسة الرياضة بانتظام.";
            }

            if (lowerMessage.Contains("كوليسترول") || lowerMessage.Contains("cholesterol"))
            {
                return "الكوليسترول الكلي الطبيعي أقل من 200 مجم/ديسيلتر. للتحكم في الكوليسترول، تناول الأطعمة الغنية بالألياف وتجنب الدهون المشبعة.";
            }

            if (lowerMessage.Contains("ضغط") || lowerMessage.Contains("pressure"))
            {
                return "ضغط الدم الطبيعي أقل من 120/80. للتحكم في ضغط الدم، قلل من تناول الملح ومارس الرياضة بانتظام.";
            }

            return "أنا هنا لمساعدتك في فهم نتائج التحاليل الطبية. يمكنك سؤالي عن أي تحليل أو معامل طبي.";
        }
    }
}


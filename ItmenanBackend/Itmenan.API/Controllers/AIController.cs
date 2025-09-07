using Itmenan.API.DTOs;
using Itmenan.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Itmenan.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AIController : ControllerBase
    {
        private readonly IAIService _aiService;
        private readonly IAuthService _authService;

        public AIController(IAIService aiService, IAuthService authService)
        {
            _aiService = aiService;
            _authService = authService;
        }

        [HttpPost("analyze/{labTestId}")]
        public async Task<ActionResult<AIAnalysisDto>> AnalyzeLabResults(string labTestId)
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _aiService.AnalyzeLabResultsAsync(labTestId, userId);
                return Ok(result);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("predict-health")]
        public async Task<ActionResult<HealthPredictionDto>> PredictHealthRisks()
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _aiService.PredictHealthRisksAsync(userId);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpPost("analyze-image")]
        public async Task<ActionResult<ImageAnalysisDto>> AnalyzeLabImage([FromBody] string imageUrl)
        {
            try
            {
                var result = await _aiService.AnalyzeLabImageAsync(imageUrl);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpPost("chat")]
        public async Task<ActionResult<ChatMessageDto>> ProcessChatMessage([FromBody] ChatRequestDto chatRequest)
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _aiService.ProcessChatMessageAsync(chatRequest.Message, chatRequest.Context, userId);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("chat/history")]
        public async Task<ActionResult<List<ChatMessageDto>>> GetChatHistory()
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _aiService.GetChatHistoryAsync(userId);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        private async Task<string> GetCurrentUserIdAsync()
        {
            var token = Request.Headers["Authorization"].FirstOrDefault()?.Split(" ").Last();
            
            if (string.IsNullOrEmpty(token))
            {
                throw new UnauthorizedAccessException("Token is required");
            }

            var user = await _authService.GetUserFromTokenAsync(token);
            return user.Id;
        }
    }
}


using Itmenan.API.DTOs;
using Itmenan.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Itmenan.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class LabTestsController : ControllerBase
    {
        private readonly ILabTestService _labTestService;
        private readonly IAuthService _authService;

        public LabTestsController(ILabTestService labTestService, IAuthService authService)
        {
            _labTestService = labTestService;
            _authService = authService;
        }

        [HttpPost]
        public async Task<ActionResult<LabTestDto>> CreateLabTest([FromBody] CreateLabTestDto createLabTestDto)
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _labTestService.CreateLabTestAsync(userId, createLabTestDto);
                return CreatedAtAction(nameof(GetLabTest), new { id = result.Id }, result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<LabTestDto>> GetLabTest(string id)
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _labTestService.GetLabTestByIdAsync(id, userId);
                
                if (result == null)
                {
                    return NotFound(new { message = "Lab test not found" });
                }

                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet]
        public async Task<ActionResult<List<LabTestDto>>> GetUserLabTests()
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _labTestService.GetUserLabTestsAsync(userId);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<LabTestDto>> UpdateLabTest(string id, [FromBody] UpdateLabTestDto updateLabTestDto)
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _labTestService.UpdateLabTestAsync(id, userId, updateLabTestDto);
                return Ok(result);
            }
            catch (ArgumentException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteLabTest(string id)
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _labTestService.DeleteLabTestAsync(id, userId);
                
                if (!result)
                {
                    return NotFound(new { message = "Lab test not found" });
                }

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("compare/{test1Id}/{test2Id}")]
        public async Task<ActionResult<LabTestComparisonDto>> CompareLabTests(string test1Id, string test2Id)
        {
            try
            {
                var userId = await GetCurrentUserIdAsync();
                var result = await _labTestService.CompareLabTestsAsync(test1Id, test2Id, userId);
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

        [HttpGet("types")]
        public async Task<ActionResult<List<LabTestTypeDto>>> GetLabTestTypes()
        {
            try
            {
                var result = await _labTestService.GetLabTestTypesAsync();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("types/category/{category}")]
        public async Task<ActionResult<List<LabTestTypeDto>>> GetLabTestTypesByCategory(string category)
        {
            try
            {
                var result = await _labTestService.GetLabTestTypesByCategoryAsync(category);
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


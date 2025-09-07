using Itmenan.API.DTOs;

namespace Itmenan.API.Services
{
    public interface IAuthService
    {
        Task<AuthResponseDto> RegisterAsync(CreateUserDto createUserDto);
        Task<AuthResponseDto> LoginAsync(LoginDto loginDto);
        Task<bool> ValidateTokenAsync(string token);
        Task<UserDto> GetUserFromTokenAsync(string token);
        string GenerateJwtToken(UserDto user);
    }
}


using Itmenan.API.DTOs;

namespace Itmenan.API.Services
{
    public interface IUserService
    {
        Task<UserDto> GetUserByIdAsync(string id);
        Task<UserDto> UpdateUserAsync(string id, UpdateUserDto updateUserDto);
        Task<bool> DeleteUserAsync(string id);
        Task<List<UserDto>> GetAllUsersAsync();
    }
}


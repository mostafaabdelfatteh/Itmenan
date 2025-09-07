using Itmenan.API.Data;
using Itmenan.API.DTOs;
using Itmenan.API.Models;
using Microsoft.EntityFrameworkCore;

namespace Itmenan.API.Services
{
    public class UserService : IUserService
    {
        private readonly ItmenanDbContext _context;

        public UserService(ItmenanDbContext context)
        {
            _context = context;
        }

        public async Task<UserDto> GetUserByIdAsync(string id)
        {
            var user = await _context.Users.FindAsync(id);
            
            if (user == null)
            {
                throw new ArgumentException("User not found");
            }

            return new UserDto
            {
                Id = user.Id,
                Email = user.Email,
                Name = user.Name,
                Phone = user.Phone,
                DateOfBirth = user.DateOfBirth,
                Gender = user.Gender,
                CreatedAt = user.CreatedAt,
                ProfileImageUrl = user.ProfileImageUrl
            };
        }

        public async Task<UserDto> UpdateUserAsync(string id, UpdateUserDto updateUserDto)
        {
            var user = await _context.Users.FindAsync(id);
            
            if (user == null)
            {
                throw new ArgumentException("User not found");
            }

            // Update user properties
            if (!string.IsNullOrEmpty(updateUserDto.Name))
                user.Name = updateUserDto.Name;

            if (updateUserDto.Phone != null)
                user.Phone = updateUserDto.Phone;

            if (updateUserDto.DateOfBirth != null)
                user.DateOfBirth = updateUserDto.DateOfBirth;

            if (updateUserDto.Gender != null)
                user.Gender = updateUserDto.Gender;

            if (updateUserDto.ProfileImageUrl != null)
                user.ProfileImageUrl = updateUserDto.ProfileImageUrl;

            user.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return await GetUserByIdAsync(id);
        }

        public async Task<bool> DeleteUserAsync(string id)
        {
            var user = await _context.Users.FindAsync(id);
            
            if (user == null) return false;

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<List<UserDto>> GetAllUsersAsync()
        {
            var users = await _context.Users
                .OrderBy(u => u.Name)
                .ToListAsync();

            return users.Select(u => new UserDto
            {
                Id = u.Id,
                Email = u.Email,
                Name = u.Name,
                Phone = u.Phone,
                DateOfBirth = u.DateOfBirth,
                Gender = u.Gender,
                CreatedAt = u.CreatedAt,
                ProfileImageUrl = u.ProfileImageUrl
            }).ToList();
        }
    }
}


using Domain.models;

namespace Application.Interfaces;

public interface IJwtTokenGenerator
{
    string GenerateToken(User user, string role);
}

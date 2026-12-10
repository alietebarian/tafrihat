using Application.Common.Constant;
using Domain.models;
using Microsoft.AspNetCore.Identity;

namespace Infrastructure.Identity;

public static class IdentitySeeder
{
    public static async Task SeedAsync(UserManager<User> userManager, RoleManager<IdentityRole> roleManager)
    {
        if (!await roleManager.RoleExistsAsync(Role.SupperAdmin))
        {
            await roleManager.CreateAsync(
                new IdentityRole(Role.SupperAdmin));
        }

        if (!await roleManager.RoleExistsAsync(Role.User))
        {
            await roleManager.CreateAsync(
                new IdentityRole(Role.User));
        }

        var admin = await userManager.FindByEmailAsync("SupperAdmin@gmail.com");

        if (admin is null)
        {
            admin = new User
            {
                FirstName = "ali",
                LastName = "ete",
                Email = "SupperAdminA1@gmail.com",
                UserName = "SupperAdminA1@gmail.com",
                EmailConfirmed = true
            };

            var result = await userManager.CreateAsync(
                admin,
                "SupperAdmin123!");

            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(admin, Role.SupperAdmin);
            }
        }
    }
}

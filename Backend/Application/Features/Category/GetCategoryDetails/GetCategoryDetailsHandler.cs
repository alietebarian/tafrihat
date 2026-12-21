using Domain.models;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Category.GetCategoryDetails;

public class GetCategoryDetailsHandler : IRequestHandler<GetCategoryDetailsQuery, Domain.models.Category>
{
    private readonly AppDbContext _context;

    public GetCategoryDetailsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Domain.models.Category> Handle(GetCategoryDetailsQuery request, CancellationToken cancellationToken)
    {
        var category = await _context.Categories
            .AsNoTracking()
            .Where(x => x.Id == request.Id)
            .Select(xx => new Domain.models.Category
            {
                Id = xx.Id,
                CategoryName = xx.CategoryName,
                Status = xx.Status,
                Products = xx.Products,
            })
                .FirstOrDefaultAsync(cancellationToken);

        if (category == null)
            throw new Exception("Category not found");

        return category;
    }
}

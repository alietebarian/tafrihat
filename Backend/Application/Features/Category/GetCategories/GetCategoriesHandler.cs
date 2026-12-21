using Domain.models;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Category.GetCategories;

public class GetCategoriesHandler : IRequestHandler<GetCategoriesCommand, List<Domain.models.Category>>
{
    private readonly AppDbContext _context;

    public GetCategoriesHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Domain.models.Category>> Handle(GetCategoriesCommand request, CancellationToken cancellationToken)
    {
        return await _context.Categories
            .Select(x =>  new Domain.models.Category
            {
                Id = x.Id,
                CategoryName = x.CategoryName,
                Status = x.Status,
                Products = x.Products,
            })
                .ToListAsync(cancellationToken);
    }
}

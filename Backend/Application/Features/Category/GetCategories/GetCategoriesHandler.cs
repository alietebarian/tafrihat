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
        var categories = await _context.Categories.ToListAsync(cancellationToken);

        return categories;
    }
}

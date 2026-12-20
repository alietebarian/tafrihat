using Domain.models;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Complex.GetComplexs;

public class GetComplexsHandler : IRequestHandler<GetComplexsQuery, List<Domain.models.Complex>>
{
    private readonly AppDbContext _context;

    public GetComplexsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Domain.models.Complex>> Handle(GetComplexsQuery request, CancellationToken cancellationToken)
    {
        return await _context.Complexs
            .Select(x => new Domain.models.Complex
            {
                Id = x.Id,
                City = x.City,
                Description = x.Description,
                Image = x.Image,
                ImageList = x.ImageList,
                Title = x.Title,
                Products = x.Products,
            })
            .ToListAsync();
    }
}

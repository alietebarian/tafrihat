using Application.Features.Product.GetProductDetails;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Complex.GetComplexDetails;

public class GetComplexDetailsHandler : IRequestHandler<GetComplexDetailsQuery, Domain.models.Complex>
{
    private readonly AppDbContext _context;

    public GetComplexDetailsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Domain.models.Complex> Handle(GetComplexDetailsQuery request, CancellationToken cancellationToken)
    {
        var complex = await _context.Complexs
            .AsNoTracking()
            .Where(x => x.Id == request.Id)
            .Select(xx => new Domain.models.Complex
            {
                Id = xx.Id,
                Image = xx.Image,
                Title = xx.Title,
                City = xx.City,
                Description = xx.Description,
                Products = xx.Products
            })
                .FirstOrDefaultAsync();

        if (complex is null)
            throw new Exception("Complex not found");
        
        return complex;
    }
}

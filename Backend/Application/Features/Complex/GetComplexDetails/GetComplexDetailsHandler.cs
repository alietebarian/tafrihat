using Application.Features.Complex.GetComplexs;
using Application.Features.Product.GetProduct;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Complex.GetComplexDetails;

public class GetComplexDetailsHandler : IRequestHandler<GetComplexDetailsQuery, GetComplexDto>
{
    private readonly AppDbContext _context;

    public GetComplexDetailsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<GetComplexDto> Handle(GetComplexDetailsQuery request, CancellationToken cancellationToken)
    {
        var complex = await _context.Complexs
            .AsNoTracking()
            .Where(x => x.Id == request.Id)
            .Select(x => new GetComplexDto
            {
                Id = x.Id,
                Title = x.Title,
                City = x.City,
                Description = x.Description,
                Image = x.Image,
                ImageList = x.ImageList,
                Products = x.Products.Select(p => new GetProductDto
                {
                    Id = p.Id,
                    Image = p.Image,
                    Title = p.Title,
                    Description = p.Description,
                    CategoryId = p.CategoryId,
                    CategoryName = p.Category.CategoryName,
                    ComplexId = p.ComplexId,
                    ComplexTitle = x.Title,
                    Price = p.Price,
                    HasDiscount = p.HasDiscount,
                    DiscountPrice = p.DiscountPrice,
                    Stock = p.Stock
                }).ToList()
            })
            .FirstOrDefaultAsync(cancellationToken);

        return complex ?? throw new Exception("Complex not found");
    }
}
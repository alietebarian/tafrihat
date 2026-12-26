using Application.Features.Product.GetProduct;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Complex.GetComplexs;

public class GetComplexsHandler : IRequestHandler<GetComplexsQuery, List<GetComplexDto>>
{
    private readonly AppDbContext _context;

    public GetComplexsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<GetComplexDto>> Handle(GetComplexsQuery request, CancellationToken cancellationToken)
    {
        return await _context.Complexs
            .AsNoTracking()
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
            .ToListAsync(cancellationToken);
    }
}
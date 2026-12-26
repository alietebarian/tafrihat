using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Product.GetProduct;

public class GetProductsHandler : IRequestHandler<GetProductQuery, List<GetProductDto>>
{
    private readonly AppDbContext _context;

    public GetProductsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<GetProductDto>> Handle(GetProductQuery request, CancellationToken cancellationToken)
    {
        var product = await _context.Products
            .AsNoTracking()
            .Select(x => new GetProductDto
            {
                Id = x.Id,
                Image = x.Image,
                ImageList = x.ImageList,
                Title = x.Title,
                Description = x.Description,
                CategoryId = x.CategoryId,
                CategoryName = x.Category.CategoryName,
                ComplexId = x.ComplexId,
                ComplexTitle = x.Complex != null ? x.Complex.Title : null,
                Price = x.Price,
                Stock = x.Stock,
                HasDiscount = x.HasDiscount,
                DiscountPrice = x.DiscountPrice
            })
                .ToListAsync(cancellationToken);

        return product;
    }
}

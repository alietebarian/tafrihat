using Application.Features.Product.GetProduct;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Product.GetProductDetails;

public class GetProductDetailsHandler : IRequestHandler<GetProductDetailsQuery, GetProductDto>
{
    private readonly AppDbContext _context;

    public GetProductDetailsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<GetProductDto> Handle(GetProductDetailsQuery request, CancellationToken cancellationToken)
    {
        var product = await _context.Products
            .AsNoTracking()
            .Where(x => x.Id == request.Id)
            .Select(xx => new GetProductDto
            {
                Id = xx.Id,
                Image = xx.Image,
                ImageList = xx.ImageList,
                Title = xx.Title,
                Description = xx.Description,
                CategoryId = xx.CategoryId,
                CategoryName = xx.Category.CategoryName,
                ComplexId = xx.ComplexId,
                ComplexTitle = xx.Complex != null ? xx.Complex.Title : null,
                Price = xx.Price,
                Stock = xx.Stock,
                HasDiscount = xx.HasDiscount,
                DiscountPrice = xx.DiscountPrice,
            })
            .FirstOrDefaultAsync(cancellationToken);

        if (product == null)
            throw new Exception("Product not found");

        return product;
    }
}

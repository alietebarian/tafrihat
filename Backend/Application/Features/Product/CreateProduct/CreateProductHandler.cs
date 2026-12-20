using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Product.CreateProduct;

public class CreateProductHandler : IRequestHandler<CreateProductCommand, Guid>
{
    private readonly AppDbContext _context;

    public CreateProductHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Handle(CreateProductCommand request, CancellationToken cancellationToken)
    {
        var category = await _context.Categories
            .FirstOrDefaultAsync(x => x.CategoryName.ToLower() == request.CategoryName.ToLower(), cancellationToken)
                ?? throw new Exception("Category not found");

        var complex = await _context.Complexs
            .FirstOrDefaultAsync(x => x.Title.ToLower() == request.ComplexTitle.ToLower(), cancellationToken)
                ?? throw new Exception("Complex not found");

        var product = new Domain.models.Product
        {
            Image = request.Image,
            Title = request.Title,
            Description = request.Description,
            CategoryId = category.Id,
            ComplexId = complex.Id,
            Price = request.Price,
            HasDiscount = request.HasDiscount,
            //DiscountPrice = request.DiscountPrice
        };

        if (product.HasDiscount == false)
            product.DiscountPrice = 0;
        else
            product.DiscountPrice = request.DiscountPrice;
            

        await _context.Products.AddAsync(product);
        await _context.SaveChangesAsync(cancellationToken);

        return product.Id;
    }
}

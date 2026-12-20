using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Product.EditProduct;

public class EditProductHandler : IRequestHandler<EditProductCommand>
{
    private readonly AppDbContext _context;

    public EditProductHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task Handle(EditProductCommand request, CancellationToken cancellationToken)
    {
        var product = await _context.Products
            .FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken)
            ?? throw new Exception("Product not found");

        var categoryExists = await _context.Categories
            .AnyAsync(x => x.Id == request.CategoryId, cancellationToken);

        if (!categoryExists)
            throw new Exception("Category not found");

        if (request.ComplexId.HasValue)
        {
            var complexExists = await _context.Complexs
                .AnyAsync(x => x.Id == request.ComplexId.Value, cancellationToken);

            if (!complexExists)
                throw new Exception("Complex not found");
        }

        product.Image = request.Image;
        product.Title = request.Title;
        product.Description = request.Description;
        product.CategoryId = request.CategoryId;
        product.ComplexId = request.ComplexId;
        product.Price = request.Price;
        product.HasDiscount = request.HasDiscount;
        product.DiscountPrice = request.DiscountPrice;

        await _context.SaveChangesAsync(cancellationToken);
    }
}
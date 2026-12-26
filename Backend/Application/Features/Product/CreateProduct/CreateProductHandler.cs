using Application.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Product.CreateProduct;

public class CreateProductHandler : IRequestHandler<CreateProductCommand, Guid>
{
    private readonly AppDbContext _context;
    private readonly IFileService _files;

    public CreateProductHandler(AppDbContext context, IFileService files)
    {
        _context = context;
        _files = files;
    }

    public async Task<Guid> Handle(CreateProductCommand request, CancellationToken cancellationToken)
    {
        var category = await _context.Categories
            .FirstOrDefaultAsync(x => x.CategoryName.ToLower() == request.CategoryName.ToLower(), cancellationToken)
            ?? throw new Exception("Category not found");

        Guid? complexId = null;
        if (!string.IsNullOrWhiteSpace(request.ComplexTitle))
        {
            var complex = await _context.Complexs
                .FirstOrDefaultAsync(x => x.Title.ToLower() == request.ComplexTitle.ToLower(), cancellationToken)
                ?? throw new Exception("Complex not found");
            complexId = complex.Id;
        }

        var saved = new List<string>();

        try
        {
            var mainImage = await _files.SaveImageAsync(request.Image, "products");
            saved.Add(mainImage);

            var gallery = new List<string>();
            foreach (var file in request.Gallery ?? [])
            {
                var path = await _files.SaveImageAsync(file, "products");
                saved.Add(path);
                gallery.Add(path);
            }

            var product = new Domain.models.Product
            {
                Image = mainImage,
                ImageList = gallery,
                Title = request.Title,
                Description = request.Description,
                CategoryId = category.Id,
                ComplexId = complexId,
                Price = request.Price,
                Stock = request.Stock,
                HasDiscount = request.HasDiscount,
                DiscountPrice = request.HasDiscount ? request.DiscountPrice : null
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync(cancellationToken);
            return product.Id;
        }
        catch
        {
            saved.ForEach(_files.DeleteImage);
            throw;
        }
    }
}
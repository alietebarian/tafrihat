using Application.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Product.EditProduct;

public class EditProductHandler : IRequestHandler<EditProductCommand>
{
    private readonly AppDbContext _context;
    private readonly IFileService _files;

    public EditProductHandler(AppDbContext context, IFileService files)
    {
        _context = context;
        _files = files;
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

        var saved = new List<string>();     // فایل‌های جدید
        var obsolete = new List<string>();  // فایل‌هایی که باید پاک شوند

        try
        {
            if (request.Image is not null)
            {
                var path = await _files.SaveImageAsync(request.Image, "products");
                saved.Add(path);
                obsolete.Add(product.Image);
                product.Image = path;
            }

            var gallery = product.ImageList?.ToList() ?? new List<string>();

            // فقط عکس‌هایی که واقعاً مال همین محصول‌اند حذف می‌شوند
            foreach (var path in request.RemovedImages ?? [])
            {
                if (gallery.Remove(path))
                    obsolete.Add(path);
            }

            foreach (var file in request.NewImages ?? [])
            {
                var path = await _files.SaveImageAsync(file, "products");
                saved.Add(path);
                gallery.Add(path);
            }

            product.ImageList = gallery;
            product.Title = request.Title;
            product.Description = request.Description;
            product.CategoryId = request.CategoryId;
            product.Stock = request.Stock;
            product.ComplexId = request.ComplexId;
            product.Price = request.Price;
            product.HasDiscount = request.HasDiscount;
            product.DiscountPrice = request.DiscountPrice;

            await _context.SaveChangesAsync(cancellationToken);
        }
        catch
        {
            saved.ForEach(_files.DeleteImage);
            throw;
        }

        // فقط بعد از ذخیره‌ی موفق
        obsolete.ForEach(_files.DeleteImage);
    }
}
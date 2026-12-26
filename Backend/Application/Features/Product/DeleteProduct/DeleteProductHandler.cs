using Application.Interfaces;
using MediatR;
using Persistence;

namespace Application.Features.Product.DeleteProduct;

public class DeleteProductHandler : IRequestHandler<DeleteProductCommand>
{
    private readonly AppDbContext _context;
    private readonly IFileService _files;

    public DeleteProductHandler(AppDbContext context, IFileService files)
    {
        _context = context;
        _files = files;
    }

    public async Task Handle(DeleteProductCommand request, CancellationToken cancellationToken)
    {
        var product = await _context.Products.FindAsync([request.Id], cancellationToken)
            ?? throw new Exception("Product not found");

        _context.Products.Remove(product);
        await _context.SaveChangesAsync(cancellationToken);

        // فقط بعد از حذف موفق از دیتابیس
        _files.DeleteImage(product.Image);
        product.ImageList?.ForEach(_files.DeleteImage);
    }
}
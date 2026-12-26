using Application.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Complex.DeleteComplex;

public class DeleteComplexHandler : IRequestHandler<DeleteComplexCommand>
{
    private readonly AppDbContext _context;
    private readonly IFileService _files;

    public DeleteComplexHandler(AppDbContext context, IFileService files)
    {
        _context = context;
        _files = files;
    }

    public async Task Handle(DeleteComplexCommand request, CancellationToken cancellationToken)
    {
        var complex = await _context.Complexs.FindAsync([request.Id], cancellationToken)
            ?? throw new Exception("Complex not found");

        var hasProducts = await _context.Products
            .AnyAsync(x => x.ComplexId == request.Id, cancellationToken);

        if (hasProducts)
            throw new Exception("این مجموعه محصول دارد. ابتدا محصولات آن را حذف یا منتقل کنید.");

        _context.Complexs.Remove(complex);
        await _context.SaveChangesAsync(cancellationToken);

        // فقط بعد از حذف موفق از دیتابیس
        _files.DeleteImage(complex.Image);
        complex.ImageList?.ForEach(_files.DeleteImage);
    }
}
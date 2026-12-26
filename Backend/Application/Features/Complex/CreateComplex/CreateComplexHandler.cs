using Application.Interfaces;
using MediatR;
using Persistence;

namespace Application.Features.Complex.CreateComplex;

public class CreateComplexHandler : IRequestHandler<CreateComplexCommand, Guid>
{
    private readonly AppDbContext _context;
    private readonly IFileService _files;

    public CreateComplexHandler(AppDbContext context, IFileService files)
    {
        _context = context;
        _files = files;
    }

    public async Task<Guid> Handle(CreateComplexCommand request, CancellationToken cancellationToken)
    {
        var saved = new List<string>();

        try
        {
            var mainImage = await _files.SaveImageAsync(request.Image, "complexes");
            saved.Add(mainImage);

            var gallery = new List<string>();
            foreach (var file in request.Gallery ?? [])
            {
                var path = await _files.SaveImageAsync(file, "complexes");
                saved.Add(path);
                gallery.Add(path);
            }

            var complex = new Domain.models.Complex
            {
                Image = mainImage,
                ImageList = gallery,
                Title = request.Title,
                Description = request.Description
            };

            _context.Complexs.Add(complex);
            await _context.SaveChangesAsync(cancellationToken);
            return complex.Id;
        }
        catch
        {
            saved.ForEach(_files.DeleteImage);
            throw;
        }
    }
}
using Application.Interfaces;
using MediatR;
using Persistence;

namespace Application.Features.Complex.EditComplex;

public class EditComplexHandler : IRequestHandler<EditComplexCommand>
{
    private readonly AppDbContext _context;
    private readonly IFileService _files;

    public EditComplexHandler(AppDbContext context, IFileService files)
    {
        _context = context;
        _files = files;
    }

    public async Task Handle(EditComplexCommand request, CancellationToken cancellationToken)
    {
        var complex = await _context.Complexs.FindAsync([request.Id], cancellationToken)
            ?? throw new Exception("Complex not found");

        var saved = new List<string>();
        var obsolete = new List<string>();

        try
        {
            if (request.Image is not null)
            {
                var path = await _files.SaveImageAsync(request.Image, "complexes");
                saved.Add(path);
                obsolete.Add(complex.Image);
                complex.Image = path;
            }

            var gallery = complex.ImageList?.ToList() ?? new List<string>();

            foreach (var path in request.RemovedImages ?? [])
            {
                if (gallery.Remove(path))
                    obsolete.Add(path);
            }

            foreach (var file in request.NewImages ?? [])
            {
                var path = await _files.SaveImageAsync(file, "complexes");
                saved.Add(path);
                gallery.Add(path);
            }

            complex.ImageList = gallery;
            complex.Title = request.Title;
            complex.City = request.City;
            complex.Description = request.Description;

            await _context.SaveChangesAsync(cancellationToken);
        }
        catch
        {
            saved.ForEach(_files.DeleteImage);
            throw;
        }

        obsolete.ForEach(_files.DeleteImage);
    }
}
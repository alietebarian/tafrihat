using MediatR;
using Persistence;

namespace Application.Features.Complex.EditComplex;

internal class EditComplexHandler : IRequestHandler<EditComplexCommand>
{
    private readonly AppDbContext _context;

    public EditComplexHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task Handle(EditComplexCommand request, CancellationToken cancellationToken)
    {
        var complex = await _context.Complexs.FindAsync(request.Id, cancellationToken)
            ?? throw new Exception("Complex not found");

        complex.Image = request.Image;
        complex.Title = request.Title;
        complex.Description = request.Description;

        await _context.SaveChangesAsync(cancellationToken);
    }
}

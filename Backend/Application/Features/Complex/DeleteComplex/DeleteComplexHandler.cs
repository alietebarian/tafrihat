using MediatR;
using Persistence;

namespace Application.Features.Complex.DeleteComplex;

public class DeleteComplexHandler : IRequestHandler<DeleteComplexCommand>
{
    private readonly AppDbContext _context;

    public DeleteComplexHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task Handle(DeleteComplexCommand request, CancellationToken cancellationToken)
    {
        var complex = await _context.Complexs.FindAsync(request.Id, cancellationToken)
           ?? throw new Exception("Complex not found");

        _context.Complexs.Remove(complex);
        await _context.SaveChangesAsync(cancellationToken);
    }
}

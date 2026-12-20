using Domain.models;
using MediatR;
using Persistence;

namespace Application.Features.Complex.CreateComplex;

public class CreateComplexHandler : IRequestHandler<CreateComplexCommand, Guid>
{
    private readonly AppDbContext _context;

    public CreateComplexHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Handle(CreateComplexCommand request, CancellationToken cancellationToken)
    {
        var complex = new Domain.models.Complex
        {
            Image = request.Image,
            Description = request.Description,
            Title = request.Title,
        };

        await _context.Complexs.AddAsync(complex);
        await _context.SaveChangesAsync(cancellationToken);

        return complex.Id;
    }
}

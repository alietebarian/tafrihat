using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Complex.GetComplexs;

public class GetComplexsHandler : IRequestHandler<GetComplexsQuery, List<Domain.models.Complex>>
{
    private readonly AppDbContext _context;

    public GetComplexsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Domain.models.Complex>> Handle(GetComplexsQuery request, CancellationToken cancellationToken)
    {
        return await _context.Complexs.ToListAsync(cancellationToken);
    }
}

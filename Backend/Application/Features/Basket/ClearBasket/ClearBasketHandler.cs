using Application.Interface;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Basket.ClearBasket;

public class ClearBasketHandler : IRequestHandler<ClearBasketCommand>
{
    private readonly AppDbContext _context;
    private readonly ICurrentUserService _currentUserService;

    public ClearBasketHandler(ICurrentUserService currentUserService, AppDbContext context)
    {
        _currentUserService = currentUserService;
        _context = context;
    }

    public async Task Handle(ClearBasketCommand request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId;

        if (string.IsNullOrWhiteSpace(userId))
            throw new UnauthorizedAccessException();

        var basket = await _context.Baskets
            .Include(x => x.Items)
            .FirstOrDefaultAsync(x => x.UserId == userId, cancellationToken);

        if (basket is null)
            throw new KeyNotFoundException("Basket not found.");

        _context.BasketItems.RemoveRange(basket.Items);
        await _context.SaveChangesAsync(cancellationToken);
    }
}

using Application.Interface;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Basket.RemoveItem;

public class RemoveItemHandler : IRequestHandler<RemoveItemCommand>
{
    private readonly AppDbContext _context;
    private readonly ICurrentUserService _currentUserService;

    public RemoveItemHandler(ICurrentUserService currentUserService, AppDbContext context)
    {
        _currentUserService = currentUserService;
        _context = context;
    }

    public async Task Handle(RemoveItemCommand request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId;

        if (string.IsNullOrWhiteSpace(userId))
            throw new UnauthorizedAccessException();

        var basketItem = await _context.BasketItems
            .Include(x => x.Basket)
            .FirstOrDefaultAsync(x => x.Id == request.BasketItemId && x.Basket.UserId == userId, cancellationToken);

        if (basketItem is null)
            throw new KeyNotFoundException("Cart item not found.");

        _context.BasketItems.Remove(basketItem);
        await _context.SaveChangesAsync(cancellationToken);
    }
}

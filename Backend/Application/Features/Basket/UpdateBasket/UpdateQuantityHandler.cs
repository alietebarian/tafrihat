using Application.Interface;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Basket.UpdateBasket;

public class UpdateQuantityHandler : IRequestHandler<UpdateQuantityCommand>
{
    private readonly AppDbContext _context;
    private readonly ICurrentUserService _currentUserService;

    public UpdateQuantityHandler(ICurrentUserService currentUserService, AppDbContext context)
    {
        _currentUserService = currentUserService;
        _context = context;
    }

    public async Task Handle(UpdateQuantityCommand request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId;

        if (string.IsNullOrWhiteSpace(userId))
            throw new UnauthorizedAccessException();

        var item = await _context.BasketItems
            .Include(x => x.Basket)
            .Include(x => x.Product)
            .FirstOrDefaultAsync(x => x.Id == request.BasketItemId && x.Basket.UserId == userId, cancellationToken);

        if (item == null)
            throw new KeyNotFoundException("Basket item not found");

        if (request.Quantity > item.Product.Stock)
            throw new InvalidOperationException("Insufficient stock.");

        item.Quantity = request.Quantity;

        await _context.SaveChangesAsync(cancellationToken);
    }
}

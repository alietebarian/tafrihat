using Application.Interface;
using Domain.models;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Basket.AddItem;

public class AddItemHandler : IRequestHandler<AddItemCommand>
{
    private readonly AppDbContext _context;
    private readonly ICurrentUserService _currentUserService;

    public AddItemHandler(AppDbContext context, ICurrentUserService currentUserService)
    {
        _context = context;
        _currentUserService = currentUserService;
    }

    public async Task Handle(AddItemCommand request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId;

        if (string.IsNullOrWhiteSpace(userId))
            throw new UnauthorizedAccessException();

        if (request.Quantity <= 0)
            throw new InvalidOperationException("Quantity must be greater than zero.");

        var product = await _context.Products
            .FirstOrDefaultAsync(x => x.Id == request.ProductId, cancellationToken)
                ?? throw new Exception("Product not found.");

        var basket = await _context.Baskets
            .Include(x => x.Items)
            .FirstOrDefaultAsync(x => x.UserId == userId, cancellationToken);

        if (basket is null)
        {
            basket = new Domain.models.Basket { UserId = userId };
            _context.Baskets.Add(basket);
        }

        var item = basket.Items.FirstOrDefault(x => x.ProductId == request.ProductId);
        var newQuantity = (item?.Quantity ?? 0) + request.Quantity;

        if (newQuantity > product.Stock)
            throw new InvalidOperationException("Insufficient stock.");

        if (item is not null)
        {
            item.Quantity = newQuantity;
        }
        else
        {
            _context.Add(new BasketItem
            {
                BasketId = basket.Id,
                ProductId = request.ProductId,
                Quantity = request.Quantity
            });
        }

        await _context.SaveChangesAsync(cancellationToken);
    }
}

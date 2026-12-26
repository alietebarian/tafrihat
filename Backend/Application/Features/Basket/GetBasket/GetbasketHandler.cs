using Application.Interface;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.Features.Basket.GetBasket;

public class GetbasketHandler : IRequestHandler<GetbasketQuery, BasketDto>
{
    private readonly AppDbContext _context;
    private readonly ICurrentUserService _currentUserService;

    public GetbasketHandler(AppDbContext context, ICurrentUserService currentUserService)
    {
        _context = context;
        _currentUserService = currentUserService;
    }

    public async Task<BasketDto> Handle(GetbasketQuery request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId;

        if (string.IsNullOrWhiteSpace(userId))
            throw new UnauthorizedAccessException();

        var basket = await _context.Baskets
            .AsNoTracking()
            .Include(b => b.Items)
            .ThenInclude(i => i.Product)
            .FirstOrDefaultAsync(x => x.UserId == userId, cancellationToken);

        if (basket is null)
            return new BasketDto();

        return new BasketDto
        {
            Id = basket.Id,
            TotalPrice = basket.Items.Sum(x => x.Product.Price * x.Quantity),

            Items = basket.Items.Select(x => new BasketItemDto
            {
                Id = x.Id,
                Image = x.Product.Image,
                ProductId = x.ProductId,
                ProductName = x.Product.Title,
                Price = x.Product.Price,
                Quantity = x.Quantity
            })
                .ToList()
        };
    }
}

using MediatR;

namespace Application.Features.Basket.UpdateBasket;

public record UpdateQuantityCommand
(
    Guid BasketItemId,
    int Quantity
) : IRequest;
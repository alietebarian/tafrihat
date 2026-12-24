using MediatR;

namespace Application.Features.Basket.RemoveItem;

public record RemoveItemCommand(Guid BasketItemId) : IRequest;
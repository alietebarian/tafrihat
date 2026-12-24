using MediatR;

namespace Application.Features.Basket.AddItem;

public record AddItemCommand(
    Guid ProductId,
    int Quantity
) : IRequest;


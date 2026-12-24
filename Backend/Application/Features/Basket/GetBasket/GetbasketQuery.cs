using MediatR;

namespace Application.Features.Basket.GetBasket;

public record GetbasketQuery : IRequest<BasketDto>;

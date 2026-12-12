using MediatR;

namespace Application.Features.Product.GetProduct;

public record GetProductQuery() : IRequest<List<GetProductDto>>;

using Application.Features.Product.GetProduct;
using MediatR;

namespace Application.Features.Product.GetProductDetails;

public record GetProductDetailsQuery(Guid Id) : IRequest<GetProductDto>;

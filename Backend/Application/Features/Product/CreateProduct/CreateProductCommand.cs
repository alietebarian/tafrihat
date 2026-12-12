using MediatR;

namespace Application.Features.Product.CreateProduct;

public record CreateProductCommand(
    string Image,
    string Title,
    string Description,
    int Price,
    string CategoryName,
    bool HasDiscount,
    int? DiscountPrice
) : IRequest<Guid>;

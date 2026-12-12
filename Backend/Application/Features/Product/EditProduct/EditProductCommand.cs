using MediatR;

namespace Application.Features.Product.EditProduct;

public record EditProductCommand(
    Guid Id,
    string Image,
    string Title,
    string Description,
    Guid CategoryId,
    int Price,
    bool HasDiscount,
    int? DiscountPrice
) : IRequest;

using MediatR;

namespace Application.Features.Product.EditProduct;

public record EditProductCommand(
    Guid Id,
    string Image,
    string Title,
    string Description,
    Guid CategoryId,
    Guid? ComplexId,
    int Price,
    bool HasDiscount,
    int? DiscountPrice
) : IRequest;
using MediatR;

namespace Application.Features.Product.CreateProduct;

public record CreateProductCommand(
    string Image,
    string Title,
    string Description,
    int Price,
    string CategoryName,
    string ComplexTitle,
    bool HasDiscount,
    int? DiscountPrice
) : IRequest<Guid>;

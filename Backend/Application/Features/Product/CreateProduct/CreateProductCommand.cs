using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.Features.Product.CreateProduct;

public record CreateProductCommand(
    IFormFile Image,
    List<IFormFile>? Gallery,
    string Title,
    string Description,
    int Price,
    int Stock,
    string CategoryName,
    string? ComplexTitle,
    bool HasDiscount,
    int? DiscountPrice
) : IRequest<Guid>;
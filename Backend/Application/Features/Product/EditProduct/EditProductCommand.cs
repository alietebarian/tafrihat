using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.Features.Product.EditProduct;

public record EditProductCommand(
    Guid Id,
    IFormFile? Image,               
    List<IFormFile>? NewImages,   
    List<string>? RemovedImages,
    string Title,
    string Description,
    Guid CategoryId,
    Guid? ComplexId,
    int Stock,
    int Price,
    bool HasDiscount,
    int? DiscountPrice
) : IRequest;
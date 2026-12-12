using Application.Features.Product.CreateProduct;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

public class ProductController : BaseApiController
{
    private readonly IMediator _mediator;

    public ProductController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpPost]
    public async Task<IActionResult> CreateProduct([FromForm] CreateProductDto dto)
    {
        var command = new CreateProductCommand(
            //"product image string",
            dto.Image,
            dto.Title,
            dto.Description,
            dto.Price,
            dto.CategoryName,
            dto.HasDiscount,
            dto.DiscountPrice
        );

        var productId = await _mediator.Send(command);

        return Ok(new { id = productId  });
    }
}

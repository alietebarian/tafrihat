using Api.Dtos;
using Application.Features.Product.CreateProduct;
using Application.Features.Product.DeleteProduct;
using Application.Features.Product.EditProduct;
using Application.Features.Product.GetProduct;
using Application.Features.Product.GetProductDetails;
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

    [HttpGet]
    public async Task<IActionResult> GetProducts()
    {
        var result = await _mediator.Send(new GetProductQuery());
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetProductDetails(Guid id)
    {
        var result = await _mediator.Send(new GetProductDetailsQuery(id));
        return Ok(result);
    }

    //[HttpPost]
    //public async Task<IActionResult> CreateProduct([FromForm] CreateProductDto dto)
    //{
    //    var command = new CreateProductCommand(
    //        //"product image string",
    //        dto.Image,
    //        dto.Title,
    //        dto.Description,
    //        dto.Price,
    //        dto.CategoryName,
    //        dto.ComplexTitle,
    //        dto.HasDiscount,
    //        dto.DiscountPrice
    //    );

    //    var productId = await _mediator.Send(command);

    //    return Ok(new { id = productId  });
    //}

    [HttpPost]
    public async Task<IActionResult> Create([FromForm] CreateProductCommand command)
    {
        var id = await _mediator.Send(command);
        return Ok(new { id });
    }

    //[HttpPut("{id}")]
    //public async Task<IActionResult> EditProduct(Guid id, [FromForm] EditProductDto dto)
    //{
    //    var command = new EditProductCommand(
    //        id,
    //        dto.Image,
    //        dto.Title,
    //        dto.Description,
    //        dto.CategoryId,
    //        dto.ComplexId,
    //        dto.Price,
    //        dto.HasDiscount,
    //        dto.DiscountPrice
    //    );

    //    await _mediator.Send(command);
    //    return NoContent();
    //}

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Edit(Guid id, [FromForm] EditProductCommand command)
    {
        await _mediator.Send(command with { Id = id });
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProduct(Guid id)
    {
        await _mediator.Send(new DeleteProductCommand(id));
        return Ok();
    }
}

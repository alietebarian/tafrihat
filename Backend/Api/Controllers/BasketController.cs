using Api.Dtos;
using Application.Features.Basket.AddItem;
using Application.Features.Basket.ClearBasket;
using Application.Features.Basket.GetBasket;
using Application.Features.Basket.RemoveItem;
using Application.Features.Basket.UpdateBasket;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

public class BasketController : BaseApiController
{
    private readonly IMediator _mediator;

    public BasketController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<IActionResult> GetBasket()
    {
        return Ok(await _mediator.Send(new GetbasketQuery()));
    }

    // basket Item put
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateQuantity(Guid id, [FromBody] UpdateQuantityDto dto)
    {
        await _mediator.Send(new UpdateQuantityCommand(id, dto.Quantity));

        return Ok();
    }

    [HttpPost]
    public async Task<IActionResult> AddItem([FromBody] AddItemCommand command)
    {
        await _mediator.Send(command);

        return Ok();
    }

    // basket Item delete
    [HttpDelete("{id}")]
    public async Task<IActionResult> RemoveItem(Guid id)
    {
        await _mediator.Send(new RemoveItemCommand(id));

        return Ok();
    }

    // basket Item delete
    [HttpDelete]
    public async Task<IActionResult> ClearBasket()
    {
        await _mediator.Send(new ClearBasketCommand());

        return Ok();
    }
}

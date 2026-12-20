using Api.Dtos;
using Application.Features.Category.EditCategory;
using Application.Features.Complex.CreateComplex;
using Application.Features.Complex.DeleteComplex;
using Application.Features.Complex.EditComplex;
using Application.Features.Complex.GetComplexDetails;
using Application.Features.Complex.GetComplexs;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

public class ComplexController : BaseApiController
{
    private readonly IMediator _mediator;

    public ComplexController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<IActionResult> GetComplex()
    {
        var complexs = await _mediator.Send(new GetComplexsQuery());

        return Ok(complexs);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetComplex(Guid id)
    {
        var result = await _mediator.Send(new GetComplexDetailsQuery(id));

        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> CreateComplex([FromBody] CreateComplexCommand command)
    {
        var complex = await _mediator.Send(command);

        return Ok(complex);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> EditComplex(Guid id, [FromForm] EditComplexDto dto)
    {
        var command = new EditComplexCommand(
            id,
            dto.Image,
            dto.Title,
            dto.Description
        );

        await _mediator.Send(command);
        return Ok(command);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteComplex(Guid id)
    {
        await _mediator.Send(new DeleteComplexCommand(id));

        return NoContent();
    }

}

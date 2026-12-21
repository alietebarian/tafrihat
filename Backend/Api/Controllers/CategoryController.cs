using Application.Features.Category.CreateCategory;
using Application.Features.Category.DeleteCategory;
using Application.Features.Category.EditCategory;
using Application.Features.Category.GetCategories;
using Application.Features.Category.GetCategoryDetails;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

public class CategoryController : BaseApiController
{
    private readonly IMediator _mediator;

    public CategoryController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllCategories()
    {
        var categories = await _mediator.Send(new GetCategoriesCommand());
        return Ok(categories);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetCategoryDetails(Guid id)
    {
        var result = await _mediator.Send(new GetCategoryDetailsQuery(id));

        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> CreateCategory([FromBody] CreateCategoryCommand command)
    {
        var category = await _mediator.Send(command);
        return Ok(category);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteCategory(Guid id)
    {
        await _mediator.Send(new DeleteCategoryCommand(id));

        return NoContent();
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> EditActivity(Guid id, EditCategoryCommand command)
    {
        var commandd = new EditCategoryCommand(id, command.Name, command.Status);

        await _mediator.Send(commandd);

        return Ok();
    }
}

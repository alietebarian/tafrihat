using MediatR;

namespace Application.Features.Category.DeleteCategory;

public record DeleteCategoryCommand(Guid Id) : IRequest;

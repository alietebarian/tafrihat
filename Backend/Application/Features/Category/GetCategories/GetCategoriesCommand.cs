using Domain.models;
using MediatR;

namespace Application.Features.Category.GetCategories;

public record GetCategoriesCommand() : IRequest<List<Domain.models.Category>>;

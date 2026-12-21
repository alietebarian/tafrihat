using MediatR;

namespace Application.Features.Category.GetCategoryDetails;

public record GetCategoryDetailsQuery(Guid Id) : IRequest<Domain.models.Category>;


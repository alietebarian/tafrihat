using MediatR;

namespace Application.Features.Complex.GetComplexDetails;

public record GetComplexDetailsQuery(Guid Id) : IRequest<Domain.models.Complex>;


using Application.Features.Complex.GetComplexs;
using MediatR;

namespace Application.Features.Complex.GetComplexDetails;

public record GetComplexDetailsQuery(Guid Id) : IRequest<GetComplexDto>;
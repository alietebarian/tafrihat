using MediatR;

namespace Application.Features.Complex.GetComplexs;

public record GetComplexsQuery() : IRequest<List<GetComplexDto>>;
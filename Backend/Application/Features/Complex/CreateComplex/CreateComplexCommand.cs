using MediatR;

namespace Application.Features.Complex.CreateComplex;

public record CreateComplexCommand(string Image, string Title, string Description) : IRequest<Guid>;

using MediatR;

namespace Application.Features.Complex.EditComplex;

public record EditComplexCommand(Guid Id, string Image, string Title, string Description) : IRequest;

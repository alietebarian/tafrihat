using MediatR;

namespace Application.Features.Complex.DeleteComplex;

public record DeleteComplexCommand(Guid Id) : IRequest;


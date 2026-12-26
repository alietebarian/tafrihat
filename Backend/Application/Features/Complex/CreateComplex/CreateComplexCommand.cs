using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.Features.Complex.CreateComplex;

public record CreateComplexCommand(
    IFormFile Image,
    List<IFormFile>? Gallery,
    string Title,
    string Description
) : IRequest<Guid>;
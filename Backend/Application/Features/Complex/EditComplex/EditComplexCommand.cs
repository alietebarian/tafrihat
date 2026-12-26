using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.Features.Complex.EditComplex;

public record EditComplexCommand(
    Guid Id,
    IFormFile? Image,
    List<IFormFile>? NewImages,
    List<string>? RemovedImages,
    string Title,
    string City,
    string Description
) : IRequest;
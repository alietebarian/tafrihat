using Application.Features.Product.GetProduct;

namespace Application.Features.Complex.GetComplexs;

public class GetComplexDto
{
    public Guid Id { get; set; }
    public string Image { get; set; } = null!;
    public string Title { get; set; } = null!;
    public List<string>? ImageList { get; set; }
    public string City { get; set; } = null!;
    public string Description { get; set; } = null!;
    public List<GetProductDto> Products { get; set; } = new();
}
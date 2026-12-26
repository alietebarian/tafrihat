using Domain.models;

namespace Application.Features.Product.GetProduct;

public class GetProductDto
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Image { get; set; } = null!;
    public List<string>? ImageList { get; set; }
    public int Stock { get; set; }
    public string Title { get; set; } = null!;
    public string Description { get; set; } = null!;
    public Guid CategoryId { get; set; }
    public string CategoryName { get; set; } = null!;
    public Guid? ComplexId { get; set; }
    public string? ComplexTitle { get; set; }
    public int Price { get; set; }
    public bool HasDiscount { get; set; } = false;
    public int? DiscountPrice { get; set; }
}

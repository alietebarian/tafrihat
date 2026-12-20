namespace Application.Features.Product.CreateProduct;

public class CreateProductDto
{
    public string Image { get; set; } = null!;
    public string Title { get; set; } = null!;
    public string Description { get; set; } = null!;
    public string CategoryName { get; set; } = null!;
    public string ComplexTitle { get; set; } = null!;
    public int Price { get; set; }
    public bool HasDiscount { get; set; } = false;
    public int? DiscountPrice { get; set; }
}

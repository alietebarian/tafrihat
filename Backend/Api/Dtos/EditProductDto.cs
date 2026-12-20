namespace Api.Dtos;

public class EditProductDto
{
    public string Image { get; set; } = null!;
    public string Title { get; set; } = null!;
    public string Description { get; set; } = null!;
    public Guid CategoryId { get; set; }
    public Guid? ComplexId { get; set; }
    public int Price { get; set; }
    public bool HasDiscount { get; set; } = false;
    public int? DiscountPrice { get; set; }
}
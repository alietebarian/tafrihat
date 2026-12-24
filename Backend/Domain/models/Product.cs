namespace Domain.models;
public class Product
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Image { get; set; } = null!;
    public List<string>? ImageList { get; set; }
    public string Title { get; set; } = null!;
    public string Description { get; set; } = null!;
    public Guid CategoryId { get; set; }
    public Category Category { get; set; } = null!;
    public int Price { get; set; }
    public bool HasDiscount { get; set; } = false;
    public int? DiscountPrice { get; set; }
    public int Stock { get; set; }   ///// موجودی است که فعلا استفاده میکنیم
    public Guid? ComplexId { get; set; }
    public Complex? Complex { get; set; }

    public ICollection<BasketItem> CartItems { get; set; } = new List<BasketItem>();
}

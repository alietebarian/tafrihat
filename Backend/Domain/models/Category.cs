namespace Domain.models;

public class Category
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string CategoryName { get; set; } = null!;
    public bool Status { get; set; } = true;

    // Navigations
    public ICollection<Product> Products { get; set; } = new List<Product>();
}

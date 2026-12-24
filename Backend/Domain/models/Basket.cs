namespace Domain.models;

public class Basket
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string UserId { get; set; } = null!;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // navigation properties
    public ICollection<BasketItem> Items { get; set; }
        = new List<BasketItem>();
}

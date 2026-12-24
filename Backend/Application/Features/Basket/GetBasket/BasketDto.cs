namespace Application.Features.Basket.GetBasket;

public class BasketDto
{
    public Guid Id { get; set; }
    public decimal TotalPrice { get; set; }
    public List<BasketItemDto> Items { get; set; } = [];
}

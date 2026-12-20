namespace Application.Features.Complex.GetComplexs;

public class GetComplexDto
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Image { get; set; } = null!;
    public string Title { get; set; } = null!;
    public List<string>? ImageList { get; set; }
    public string City { get; set; } = "اصفهان";
    public string Description { get; set; } = null!;
}

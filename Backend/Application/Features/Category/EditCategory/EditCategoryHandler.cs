using MediatR;
using Persistence;

namespace Application.Features.Category.EditCategory;

public class EditCategoryHandler : IRequestHandler<EditCategoryCommand>
{
    private readonly AppDbContext _context;

    public EditCategoryHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task Handle(EditCategoryCommand request, CancellationToken cancellationToken)
    {
        var category = await _context.Categories.FindAsync(request.Id, cancellationToken)
            ?? throw new Exception("Category not found");

        category.CategoryName = request.Name;
        category.Status = request.Status;


        await _context.SaveChangesAsync(cancellationToken);
    }
}

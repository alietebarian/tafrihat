using Application.Features.Category.CreateCategory;
using FluentValidation;

public class CreateCategoryValidator : AbstractValidator<CreateCategoryCommand>
{
    public CreateCategoryValidator()
    {
        RuleFor(x => x.Name)
            .Must(name => name.Length <= 100)
            .WithMessage("نام دسته‌بندی نباید بیشتر از ۱۰۰ کاراکتر باشد");
    }
}
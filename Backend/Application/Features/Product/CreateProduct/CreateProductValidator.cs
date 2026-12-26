using FluentValidation;

namespace Application.Features.Product.CreateProduct;

public class CreateProductValidator : AbstractValidator<CreateProductCommand>
{
    public CreateProductValidator()
    {
        RuleFor(x => x.Image)
            .NotNull()
            .WithMessage("تصویر محصول الزامی است.");

        RuleFor(x => x.Stock)
            .GreaterThanOrEqualTo(0)
            .WithMessage("موجودی محصول نمی‌تواند منفی باشد.");

        RuleFor(x => x.Title)
            .NotEmpty()
            .WithMessage("عنوان محصول الزامی است.")
            .MaximumLength(150)
            .WithMessage("عنوان محصول نمی‌تواند بیشتر از 150 کاراکتر باشد.");

        RuleFor(x => x.Description)
            .NotEmpty()
            .WithMessage("توضیحات محصول الزامی است.")
            .MaximumLength(2000)
            .WithMessage("توضیحات محصول نمی‌تواند بیشتر از 2000 کاراکتر باشد.");

        RuleFor(x => x.Price)
            .GreaterThan(0)
            .WithMessage("قیمت محصول باید بیشتر از صفر باشد.");

        RuleFor(x => x.CategoryName)
            .NotEmpty()
            .WithMessage("دسته‌بندی محصول الزامی است.");

        RuleFor(x => x.DiscountPrice)
            .GreaterThan(0)
            .When(x => x.HasDiscount && x.DiscountPrice.HasValue)
            .WithMessage("قیمت تخفیف باید بیشتر از صفر باشد.");

        RuleFor(x => x.DiscountPrice)
            .NotNull()
            .When(x => x.HasDiscount)
            .WithMessage("در صورت فعال بودن تخفیف، قیمت تخفیف الزامی است.");

        RuleFor(x => x.DiscountPrice)
            .LessThan(x => x.Price)
            .When(x => x.HasDiscount && x.DiscountPrice.HasValue)
            .WithMessage("قیمت تخفیف باید کمتر از قیمت اصلی محصول باشد.");

        RuleFor(x => x.DiscountPrice)
            .Null()
            .When(x => !x.HasDiscount)
            .WithMessage("در صورت غیرفعال بودن تخفیف، قیمت تخفیف نباید مقدار داشته باشد.");
    }
}
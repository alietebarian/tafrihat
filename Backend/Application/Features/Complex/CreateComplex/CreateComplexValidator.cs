
using Application.Features.Complex.CreateComplex;
using FluentValidation;

namespace Application.Features.Complex.CreateComplex;

public class CreateComplexValidator : AbstractValidator<CreateComplexCommand>
{
    public CreateComplexValidator()
    {
        RuleFor(x => x.Image)
            .NotEmpty()
            .WithMessage("تصویر مجموعه الزامی است.")
            .MaximumLength(500)
            .WithMessage("آدرس تصویر نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد.");

        RuleFor(x => x.Title)
            .NotEmpty()
            .WithMessage("عنوان مجموعه الزامی است.")
            .MaximumLength(150)
            .WithMessage("عنوان مجموعه نمی‌تواند بیشتر از ۱۵۰ کاراکتر باشد.");

        RuleFor(x => x.Description)
            .NotEmpty()
            .WithMessage("توضیحات مجموعه الزامی است.")
            .MinimumLength(20)
            .WithMessage("توضیحات باید حداقل ۲۰ کاراکتر باشد.")
            .MaximumLength(2000)
            .WithMessage("توضیحات نمی‌تواند بیشتر از ۲۰۰۰ کاراکتر باشد.");
    }
}

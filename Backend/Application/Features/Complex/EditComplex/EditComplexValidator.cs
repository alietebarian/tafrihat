
using FluentValidation;

namespace Application.Features.Complex.EditComplex;

public class EditComplexValidator : AbstractValidator<EditComplexCommand>
{
    public EditComplexValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty()
            .WithMessage("شناسه مجموعه الزامی است.");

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

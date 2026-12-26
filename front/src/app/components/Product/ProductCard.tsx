import { getImageUrl } from "../../../lib/utils/getImageUrl"

interface ProductCardProps {
  image: string
  title: string
  price: number
  hasDiscount: boolean
  discountPrice?: number // درصد تخفیف
  selectedProduct?: () => void
}

const formatPrice = (value: number) =>
  value.toLocaleString('fa-IR', { maximumFractionDigits: 2 })

export default function ProductCard({
  image,
  title,
  price,
  hasDiscount,
  discountPrice,
  selectedProduct
}: ProductCardProps) {
  const showDiscount = hasDiscount && discountPrice != null && discountPrice > 0
  const finalPrice = showDiscount ? price - price * (discountPrice / 100) : price

  return (
    <article className="group card cursor-pointer" onClick={selectedProduct}>
      {/* تصویر */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={getImageUrl(image)}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {showDiscount && (
          <span className="absolute start-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white shadow">
            {discountPrice!.toLocaleString('fa-IR')}٪ تخفیف
          </span>
        )}
      </div>

      {/* اطلاعات */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-bold leading-6 text-slate-800">
          {title}
        </h3>

        <div className="mt-auto flex flex-col">
          {showDiscount && (
            <span className="text-sm text-slate-400 line-through">
              {formatPrice(price)}
            </span>
          )}
          <span className="text-lg font-black text-slate-900">
            {formatPrice(finalPrice)} <span className="text-xs font-medium text-slate-500">تومان</span>
          </span>
        </div>
        <button type="button" className="btn-primary mt-3 w-full">
          خرید بلیط
        </button>
      </div>
    </article>
  )
}
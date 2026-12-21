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
    <article className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" onClick={selectedProduct}>
      {/* تصویر */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={image}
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
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-bold leading-6 text-gray-800">
          {title}
        </h3>

        <div className="mt-auto flex flex-col">
          {showDiscount && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(price)}
            </span>
          )}
          <span className="text-lg font-extrabold text-green-600">
            {formatPrice(finalPrice)}
          </span>
        </div>
        <button className="mt-4 rounded-lg bg-green-300 px-4 py-2 text-white cursor-pointer hover:bg-red-500">
          خرید بلیط
        </button>
      </div>
    </article>
  )
}
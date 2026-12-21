import { MdOutlineLocationOn } from 'react-icons/md'

interface ComplexCardProps {
  image: string
  title: string
  productsCount: number
  city: string
  selectedComplex?: () => void
}

export default function ComplexCard({
  image,
  title,
  productsCount,
  city,
  selectedComplex
}: ComplexCardProps) {
  return (
    <article className="group cursor-pointer relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" onClick={selectedComplex}>
      {/* تصویر */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* گرادیان پایین عکس */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />

        {/* بج شهر */}
        {city && (
          <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-700 shadow backdrop-blur">
            <MdOutlineLocationOn size={16} className="text-green-600" />
            {city}
          </span>
        )}
      </div>

      {/* اطلاعات */}
      <div className="flex flex-col gap-2 p-4">
        {title && (
          <h3 className="line-clamp-1 text-base font-bold text-gray-800">
            {title}
          </h3>
        )}

        <p className="text-sm text-gray-500">
          <span className="font-bold text-green-600">
            {productsCount.toLocaleString('fa-IR')}
          </span>{' '}
          تفریح
        </p>
      </div>
    </article>
  )
}
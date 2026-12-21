import { useNavigate, useParams } from 'react-router-dom'
import { PiNewspaperThin } from 'react-icons/pi'
import { useComplex } from '../lib/hooks/complex/useComplex'
import ProductList from '../app/components/Product/ProductList'
import ProductCard from '../app/components/Product/ProductCard'

export default function ComplexDetails() {
    const { complexId } = useParams()
    const navigate = useNavigate()
    const { complex, loadingComplex, errorLoadingComplex } = useComplex(complexId)

    if (loadingComplex)
        return <p className="py-16 text-center text-slate-500">در حال بارگذاری...</p>

    if (errorLoadingComplex)
        return <p className="py-16 text-center text-red-600">خطا در دریافت مجموعه</p>

    if (!complex)
        return <p className="py-16 text-center text-slate-500">مجموعه پیدا نشد</p>

    return (
        <div className="py-6">
            <img src={complex.image} alt={complex.title} className="h-64 w-full rounded-2xl bg-slate-100 object-cover md:h-80" />
            <h1 className="mt-4 page-title">{complex.title}</h1>
            <p className="text-slate-500">{complex.city}</p>

            <ProductList title="تفریحات این مجموعه" icon={<PiNewspaperThin />}>
                {complex.products?.map((product) => (
                    <ProductCard
                        key={product.id}
                        {...product}
                        selectedProduct={() => navigate(`/products/${product.id}`)}
                    />
                ))}
            </ProductList>

            {complex.products?.length === 0 && (
                <p className="text-center text-slate-500">هنوز تفریحی ثبت نشده است.</p>
            )}
        </div>
    )
}
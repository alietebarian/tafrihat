import { useMemo } from 'react'
import { useProduct } from '../../../lib/hooks/product/useProduct'
import ProductList from './ProductList'
import { PiNewspaperThin } from 'react-icons/pi'
import ProductCard from './ProductCard'
import { useNavigate } from 'react-router-dom'

export default function ProductSection() {
    const { errorLoadingProducts, loadingProducts, products } = useProduct()
    const navigate = useNavigate()

    // انتخاب تصادفی محصولات
    const shuffledProducts = useMemo(() => {
        if (!products) return []

        return [...products].sort(() => Math.random() - 0.5)
    }, [products])

    // جدیدترین محصولات (فعلاً تصادفی)
    const newProducts = useMemo(() => {
        return shuffledProducts.slice(0, 4)
    }, [shuffledProducts])

    // محصولات تخفیف دار
    const discountedProducts = useMemo(() => {
        return products
            ?.filter((product) => product.hasDiscount)
            .slice(0, 4) ?? []
    }, [products])

    // محبوب ترین محصولات (فعلاً تصادفی)
    const popularProducts = useMemo(() => {
        return shuffledProducts.slice(0, 4)
    }, [shuffledProducts])

    if (loadingProducts)
        return (
            <div className="flex items-center justify-center gap-3 py-16 text-gray-500">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-green-500" />
                <p>در حال بارگذاری...</p>
            </div>
        )

    if (errorLoadingProducts)
        return (
            <div className="my-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-red-600">
                خطا در دریافت محصولات
            </div>
        )

    return (
        <div className="flex flex-col gap-6 ">
            <ProductList title="جدیدترین تفریحات" icon={<PiNewspaperThin />}>
                {newProducts.map((product) => (
                    <ProductCard key={product.id} {...product} selectedProduct={() => navigate(`/products/${product.id}`)} />
                ))}
            </ProductList>

            <ProductList title="تفریحات تخفیف‌دار" icon={<PiNewspaperThin />}>
                {discountedProducts.map((product) => (
                    <ProductCard key={product.id} {...product} selectedProduct={() => navigate(`/products/${product.id}`)} />
                ))}
            </ProductList>

            <ProductList title="محبوب‌ترین تفریحات" icon={<PiNewspaperThin />}>
                {popularProducts.map((product) => (
                    <ProductCard key={product.id} {...product} selectedProduct={() => navigate(`/products/${product.id}`)} />
                ))}
            </ProductList>
        </div>
    )
}
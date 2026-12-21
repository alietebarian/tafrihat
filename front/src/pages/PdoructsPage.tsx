import { useNavigate } from 'react-router-dom'
import { PiNewspaperThin } from 'react-icons/pi'
import { useCategory } from '../lib/hooks/category/useCategory'
import ProductList from '../app/components/Product/ProductList'
import ProductCard from '../app/components/Product/ProductCard'

export default function ProductsPage() {
    const { categories, errorLoadingCategories, loadingCategories } = useCategory()
    const navigate = useNavigate()

    if (loadingCategories)
        return <p className="py-16 text-center text-slate-500">در حال بارگذاری...</p>

    if (errorLoadingCategories)
        return <p className="py-16 text-center text-red-600">خطا در دریافت محصولات</p>

    // فقط دسته‌هایی که محصول دارند
    const filledCategories = categories?.filter(category => category.products?.length > 0) ?? []

    return (
        <div className="flex flex-col gap-6">
            {filledCategories.map(category => (
                <ProductList key={category.id} title={category.categoryName} icon={<PiNewspaperThin />}>
                    {category.products?.slice(0, 4).map(product => (
                        <ProductCard
                            key={product.id}
                            {...product}
                            selectedProduct={() => navigate(`/products/${product.id}`)}
                        />
                    ))}
                </ProductList>
            ))}
        </div>
    )
}
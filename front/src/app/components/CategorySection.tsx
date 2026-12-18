// import { getCategories } from '../services/categoryService'
import CategoryList from './CategoryList'
import CategoryCard from './CategoryCard'
import { useCategory } from '../../lib/hooks/category/useCategory'

export default function CategorySection() {
    const { categories, loadingCategories, errorLoadingCategories } = useCategory()

    return (
        <CategoryList title="دسته بندی تفریحات" hasSwapper>
            {
                loadingCategories && (
                    <p className="my-6">در حال بارگذاری...</p>
                )
            }

            {errorLoadingCategories && <p>خطا در دریافت دسته‌بندی‌ها</p>}

            {categories?.map((category) => (
                <CategoryCard
                    key={category.id}
                    img={category.categoryName}
                    title={category.categoryName}
                />
            ))}
        </CategoryList>
    )
}
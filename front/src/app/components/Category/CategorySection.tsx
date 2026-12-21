import { ErrorMessage, Loading } from '../ui/Status'
// import { getCategories } from '../services/categoryService'
import CategoryList from './CategoryList'
import CategoryCard from './CategoryCard'
import { useCategory } from '../../../lib/hooks/category/useCategory'
import { useNavigate } from 'react-router-dom'

export default function CategorySection() {
    const { categories, loadingCategories, errorLoadingCategories } = useCategory()

    const navigate = useNavigate()

    if (loadingCategories) return <Loading />
    if (errorLoadingCategories) return <ErrorMessage message="خطا در دریافت دسته‌بندی‌ها" />

    return (
        <CategoryList title="دسته بندی تفریحات" hasSwapper>
            {categories?.map((category) => (
                <CategoryCard
                    key={category.id}
                    img={category.categoryName}
                    title={category.categoryName}
                    selectedCategory={() => navigate(`/categories/${category.id}`)}
                />
            ))}
        </CategoryList>
    )
}
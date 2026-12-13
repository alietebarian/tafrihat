// import { getCategories } from '../services/categoryService'
import CategoryList from './CategoryList'
import CategoryCard from './CategoryCard'
import { getCategories } from '../../lib/api/categoryService'

export default async function CategorySection() {
    const categories = await getCategories()

    return (
        <CategoryList title="دسته بندی تفریحات" hasSwapper>
            {categories.map((category) => (
                <CategoryCard
                    key={category.id}
                    img={category.img}
                    title={category.title}
                />
            ))}
        </CategoryList>
    )
}
import React from 'react'
import { useParams } from 'react-router-dom'
import { useCategory } from '../lib/hooks/category/useCategory'
import ProductList from '../app/components/Product/ProductList'
import ProductCard from '../app/components/Product/ProductCard'

export default function CategoryDetails() {
    const { categoryId } = useParams()
    const { category, loadingCategory, errorLoadingCategory } = useCategory(categoryId)    
    
    return (
        <div>
            {loadingCategory && <p>در حال بارگذاری...</p>}
            {errorLoadingCategory && <p>خطا در دریافت دسته‌بندی</p>}
            
            <h2 className="page-title mb-4">{category?.categoryName}</h2>

            <ProductList >
                {category?.products?.map((product) => (
                    <div key={product.id}>
                        <ProductCard key={product.id} {...product} />
                    </div>
                ))}
            </ProductList>
        </div>
    )
}

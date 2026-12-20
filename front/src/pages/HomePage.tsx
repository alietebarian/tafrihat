import { Suspense } from 'react'
import HomePagePoster from '../app/components/HomePagePoster'
import CategorySection from '../app/components/Category/CategorySection'
import ProductSection from '../app/components/Product/ProductSection'
import ComplexSection from '../app/components/Complex/ComplexSection'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <HomePagePoster />
      <Suspense fallback={<p className="my-6">در حال بارگذاری...</p>}>
        <CategorySection />
        <ProductSection/>
        <ComplexSection/>
      </Suspense>
    </div>
  )
}
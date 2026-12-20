import { Suspense } from 'react'
import HomePagePoster from '../app/components/HomePagePoster'
import CategorySection from '../app/components/CategorySection'
import ProductSection from '../app/components/ProductSection'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <HomePagePoster />
      <Suspense fallback={<p className="my-6">در حال بارگذاری...</p>}>
        <CategorySection />
        <ProductSection/>
      </Suspense>
    </div>
  )
}
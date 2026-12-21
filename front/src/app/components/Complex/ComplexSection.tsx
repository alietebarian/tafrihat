import { useComplex } from '../../../lib/hooks/complex/useComplex'
import ComplexList from './ComplexList'
import ComplexCard from './ComplexCard'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ComplexSection() {
    const { complexes, errorLoadingComplexes, loadingComplexes } = useComplex()
    const navigate = useNavigate()

    const shuffledComplex = useMemo(() => {
            if (!complexes) return []
    
            return [...complexes].sort(() => Math.random() - 0.5)
        }, [complexes])

    const complexess = useMemo(() => {
        return shuffledComplex.slice(0, 4)
    }, [shuffledComplex])

    const filteredComplex = complexess?.filter((complex) => complex.products.length > 0) ?? []
    

    if (loadingComplexes)
        return (
            <div className="flex items-center justify-center gap-3 py-16 text-gray-500">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-green-500" />
                <p>در حال بارگذاری...</p>
            </div>
        )

    if (errorLoadingComplexes)
        return (
            <div className="my-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-red-600">
                خطا در دریافت مجموعه‌ها
            </div>
        )

    return (
        <ComplexList title="مجموعه‌های گردشگری">
            {filteredComplex.map((complex) => (
                <ComplexCard
                    key={complex.id}
                    city={complex.city}
                    image={complex.image}
                    productsCount={complex.products.length}
                    title={complex.title}
                    selectedComplex={() => navigate(`/complex/${complex.id}`)}
                />
            ))}
        </ComplexList>
    )
}
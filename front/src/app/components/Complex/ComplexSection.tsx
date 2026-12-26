import { ErrorMessage, Loading } from '../ui/Status'
import { useComplex } from '../../../lib/hooks/complex/useComplex'
import ComplexList from './ComplexList'
import ComplexCard from './ComplexCard'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ComplexSection() {
    const { complexes, errorLoadingComplexes, loadingComplexes } = useComplex()
    const navigate = useNavigate()

    const visibleComplexes = useMemo(() => {
        return (complexes ?? [])
            .filter((complex) => complex.products.length > 0)
            .slice(0, 4)
    }, [complexes])

    if (loadingComplexes) return <Loading />
    if (errorLoadingComplexes) return <ErrorMessage message="خطا در دریافت مجموعه‌ها" />

    return (
        <ComplexList title="مجموعه‌های گردشگری">
            {visibleComplexes.map((complex) => (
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
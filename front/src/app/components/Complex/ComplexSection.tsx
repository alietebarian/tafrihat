import { ErrorMessage, Loading } from '../ui/Status'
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
    

    if (loadingComplexes) return <Loading />
    if (errorLoadingComplexes) return <ErrorMessage message="خطا در دریافت مجموعه‌ها" />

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
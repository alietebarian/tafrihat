import { type ReactNode } from 'react'

interface ComplexListProps {
    title: string
    children: ReactNode
}

export default function ComplexList({ title, children }: ComplexListProps) {
    return (
        <section className="py-6">
            <div className="mb-6 flex items-center gap-3">
                <h2 className="text-xl font-extrabold text-slate-800">{title}</h2>
                <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {children}
            </div>
        </section>
    )
}
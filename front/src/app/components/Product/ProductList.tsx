import { type ReactNode } from 'react'

interface ProductListProps {
  title?: string
  icon?: ReactNode
  children: ReactNode
}

export default function ProductList({ title, icon, children }: ProductListProps) {
  return (
    <section className="py-6">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-2xl text-brand-600">
          {icon}
        </span>
        <h2 className="text-xl font-extrabold text-slate-800">{title}</h2>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {children}
      </div>
    </section>
  )
}
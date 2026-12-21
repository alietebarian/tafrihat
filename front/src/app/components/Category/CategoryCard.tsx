interface CategoryCardProps {
    img: string
    title: string
    selectedCategory: () => void
}

export default function CategoryCard({ img, title, selectedCategory }: CategoryCardProps) {
    return (
        <button type="button" className="card items-center gap-3 p-5" onClick={selectedCategory}>
            <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-brand-50 text-xl font-black text-brand-700">
                {img.charAt(0)}
            </span>
            <span className="text-sm font-bold text-slate-700">{title}</span>
        </button>
    )
}

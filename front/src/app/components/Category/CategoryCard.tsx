interface CategoryCardProps {
    img: string
    title: string
    selectedCategory: () => void
}

export default function CategoryCard({ img, title, selectedCategory }: CategoryCardProps) {
    return (
        <div className="w-full cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" onClick={selectedCategory}>
            <div className="flex h-[130px] items-center justify-center bg-gray-100">
                <span className="text-sm text-gray-400">{img}</span>
            </div>

            <div className="p-4 text-center">
                <p className="text-sm font-semibold text-gray-700">{title}</p>
            </div>
        </div>
    )
}
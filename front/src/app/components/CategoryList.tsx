'use client'

import React, { Children, useState, type ReactNode } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'

import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

interface CategoryListProps {
    title: string
    hasSwapper: boolean
    children: ReactNode
}

export default function CategoryList({
    title,
    hasSwapper,
    children,
}: CategoryListProps) {
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)
    const [canGoNext, setCanGoNext] = useState(false)
    const [canGoPrev, setCanGoPrev] = useState(false)

    const updateNavigation = (swiper: SwiperType) => {
        if (swiper.destroyed) return

        setCanGoPrev(!swiper.isBeginning && !swiper.isLocked)
        setCanGoNext(!swiper.isEnd && !swiper.isLocked)
    }

    return (
        <div dir="rtl" className="my-6 mx-auto w-[80%] rounded-xl border border-gray-200 p-5">
            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">{title}</h2>

                {hasSwapper && (
                    <div className="flex gap-2">
                        <button
                            type="button"
                            aria-label="قبلی"
                            onClick={() => swiperInstance?.slidePrev()}
                            disabled={!canGoPrev}
                            className="rounded-lg border p-2 disabled:opacity-30"
                        >
                            <IoIosArrowForward size={20} />
                        </button>

                        <button
                            type="button"
                            aria-label="بعدی"
                            onClick={() => swiperInstance?.slideNext()}
                            disabled={!canGoNext}
                            className="rounded-lg border p-2 disabled:opacity-30"
                        >
                            <IoIosArrowBack size={20} />
                        </button>
                    </div>
                )}
            </div>

            {/* Content */}
            {hasSwapper ? (
                <Swiper
                    dir="rtl"
                    slidesPerView="auto"
                    spaceBetween={16}
                    watchOverflow
                    onSwiper={(swiper) => {
                        setSwiperInstance(swiper)
                        updateNavigation(swiper)
                    }}
                    onSlideChange={updateNavigation}
                    onResize={updateNavigation}
                    className="w-full !py-1"
                >
                    {Children.map(children, (child) => (
                        <SwiperSlide style={{ width: '180px' }}>
                            {child}
                        </SwiperSlide>
                    ))}
                </Swiper>
            ) : (
                <div className="flex flex-wrap gap-4">
                    {Children.map(children, (child) => (
                        <div className="w-[180px]">{child}</div>
                    ))}
                </div>
            )}
        </div>
    )
}
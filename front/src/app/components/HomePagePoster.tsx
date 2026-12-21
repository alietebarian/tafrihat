import React from 'react'
import CartFooter from './CartFooter'

export default function HomePagePoster() {
    return (
        <div className="w-full">
            {/* کانتینر اصلی بنر - عرض ثابت برای جلوگیری از کشیدگی */}
            <div
                className="relative flex w-full flex-col-reverse items-center justify-between gap-6 overflow-hidden rounded-3xl border border-brand-100 bg-brand-50 p-6 md:flex-row-reverse md:p-10"
            >
                {/* ================= بخش سمت راست: متن‌ها و لوگو ================= */}
                <div className="z-10 flex flex-col items-center text-center md:w-[35%] md:items-end md:text-right">
                    {/* لوگو - مسیر شما درست است */}
                    <img src="/icons.svg" alt="logo" className="w-44 mb-3 object-contain" />

                    <h2 className="text-[26px] font-extrabold text-brand-900 mb-2 leading-tight">
                        مرجع رزرواسیون تفریحات ایران
                    </h2>
                    <p className="text-[18px] text-brand-900 font-medium">
                        تفریحات رو با بهترین قیمت رزرو کن!
                    </p>
                </div>

                {/* ================= بخش سمت چپ: سه عکس دایره‌ای ================= */}
                <div className="z-10 flex items-center justify-center gap-3 md:w-[65%]">
                    {/* عکس ۱: غواصی (سمت راست در عکس) */}
                    <div className="size-24 lg:size-44 rounded-full border-[6px] border-white overflow-hidden shadow-lg flex-shrink-0 mt-8">
                        <img
                            // مسیر عکس خودتان: src="/diving.jpg"
                            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=400&auto=format&fit=crop"
                            alt="غواصی"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* عکس ۲: استخر سربسته (وسط، بزرگ‌تر و بالاتر) */}
                    <div className="size-36 lg:size-64 rounded-full border-[6px] border-white overflow-hidden shadow-xl flex-shrink-0 -mt-10 z-20">
                        <img
                            // مسیر عکس خودتان: src="/pool.jpg"
                            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=400&auto=format&fit=crop"
                            alt="استخر"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* عکس ۳: ساحل (سمت چپ در عکس) */}
                    <div className="size-24 lg:size-44 rounded-full border-[6px] border-white overflow-hidden shadow-lg flex-shrink-0 mt-8">
                        <img
                            // مسیر عکس خودتان: src="/beach.jpg"
                            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400&auto=format&fit=crop"
                            alt="ساحل"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* پترن مربعی محو در پس‌زمینه */}
                <div
                    className="absolute inset-0 opacity-40 pointer-events-none z-0"
                    style={{
                        backgroundImage: `linear-gradient(#dbeafe 2px, transparent 2px), linear-gradient(90deg, #dbeafe 2px, transparent 2px)`,
                        backgroundSize: '50px 50px',
                        backgroundPosition: 'center center'
                    }}
                ></div>
            </div>

            {/* فوتر کارت */}
            <CartFooter />
        </div>
    )
}
import React from 'react'
import CartFooter from './CartFooter'

export default function HomePagePoster() {
    return (
        <div className="flex flex-col items-center justify-center py-8 bg-white">
            {/* کانتینر اصلی بنر - عرض ثابت برای جلوگیری از کشیدگی */}
            <div
                className="relative flex flex-row-reverse items-center justify-between bg-gradient-to-l from-[#e8f0fa] via-[#f4f8fc] to-[#e8f0fa] w-[1200px] h-[400px] px-16 overflow-hidden shadow-sm border border-gray-200 rounded-lg"
            >
                {/* ================= بخش سمت راست: متن‌ها و لوگو ================= */}
                <div className="flex flex-col items-end text-right z-10 w-[35%]">
                    {/* لوگو - مسیر شما درست است */}
                    <img src="/icons.svg" alt="logo" className="w-44 mb-3 object-contain" />

                    <h2 className="text-[26px] font-extrabold text-[#0f2c59] mb-2 leading-tight">
                        مرجع رزرواسیون تفریحات ایران
                    </h2>
                    <p className="text-[18px] text-[#1e3a8a] font-medium">
                        تفریحات رو با بهترین قیمت رزرو کن!
                    </p>
                </div>

                {/* ================= بخش سمت چپ: سه عکس دایره‌ای ================= */}
                <div className="flex flex-row-reverse items-center gap-3 z-10 w-[65%] justify-start pl-8">
                    {/* عکس ۱: غواصی (سمت راست در عکس) */}
                    <div className="w-[180px] h-[180px] rounded-full border-[6px] border-white overflow-hidden shadow-lg flex-shrink-0 mt-8">
                        <img
                            // مسیر عکس خودتان: src="/diving.jpg"
                            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=400&auto=format&fit=crop"
                            alt="غواصی"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* عکس ۲: استخر سربسته (وسط، بزرگ‌تر و بالاتر) */}
                    <div className="w-[260px] h-[260px] rounded-full border-[6px] border-white overflow-hidden shadow-xl flex-shrink-0 -mt-10 z-20">
                        <img
                            // مسیر عکس خودتان: src="/pool.jpg"
                            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=400&auto=format&fit=crop"
                            alt="استخر"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* عکس ۳: ساحل (سمت چپ در عکس) */}
                    <div className="w-[180px] h-[180px] rounded-full border-[6px] border-white overflow-hidden shadow-lg flex-shrink-0 mt-8">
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
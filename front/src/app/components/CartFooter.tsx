import { TbTicketOff } from "react-icons/tb";
import { IoIosTimer } from "react-icons/io";
import { IoShieldCheckmarkOutline } from "react-icons/io5";

export default function CartFooter() {
    const properties = [
        { icon: <TbTicketOff size={20} />, title: "امکان کنسلی", desc: "به صورت آنلاین و تلفنی" },
        { icon: <IoIosTimer size={20} />, title: "صدور آنی بلیط", desc: "بدون نیاز به چاپ بلیط" },
        { icon: <IoShieldCheckmarkOutline size={20} />, title: "تضمین قیمت", desc: "تفریحات با بیشترین تخفیف" }
    ]

    return (
        // عرض ثابت 1200px برای هم‌ترازی با بنر بالا
        <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4">
            {
                properties.map((item, index) => (
                    <div key={index} className="flex flex-row-reverse items-center gap-3">
                        {/* دایره آبی کم‌رنگ برای آیکون */}
                        <div className="bg-brand-50 text-brand-600 p-3 rounded-full">
                            {item.icon}
                        </div>
                        <div className="flex flex-col text-right">
                            <p className="text-[15px] font-bold text-slate-800">{item.title}</p>
                            <p className="text-[13px] text-slate-500">{item.desc}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
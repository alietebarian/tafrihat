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
        <div className="w-300 shadow-sm border bg-gray-200 border-gray-200 rounded-lg flex flex-row justify-between items-center px-16 py-4 mt-4">
            {
                properties.map((item, index) => (
                    <div key={index} className="flex flex-row-reverse items-center gap-3">
                        {/* دایره آبی کم‌رنگ برای آیکون */}
                        <div className="bg-blue-50 text-blue-600 p-3 rounded-full">
                            {item.icon}
                        </div>
                        <div className="flex flex-col text-right">
                            <p className="text-[15px] font-bold text-gray-800">{item.title}</p>
                            <p className="text-[13px] text-gray-500">{item.desc}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
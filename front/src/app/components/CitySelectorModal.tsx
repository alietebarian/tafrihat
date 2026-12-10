import { useEffect, useMemo, useState } from "react";
import { MapPin, Search, X, Info } from "lucide-react";

// ====== ۳۱ مرکز استان ایران ======
const PROVINCE_CAPITALS = [
    "تهران",        // تهران
    "مشهد",         // خراسان رضوی
    "اصفهان",       // اصفهان
    "کرج",          // البرز
    "شیراز",        // فارس
    "تبریز",        // آذربایجان شرقی
    "قم",           // قم
    "اهواز",        // خوزستان
    "کرمانشاه",     // کرمانشاه
    "ارومیه",       // آذربایجان غربی
    "رشت",          // گیلان
    "زاهدان",       // سیستان و بلوچستان
    "همدان",        // همدان
    "کرمان",        // کرمان
    "یزد",          // یزد
    "اردبیل",       // اردبیل
    "بندرعباس",     // هرمزگان
    "اراک",         // مرکزی
    "زنجان",        // زنجان
    "سنندج",        // کردستان
    "قزوین",        // قزوین
    "خرم‌آباد",     // لرستان
    "گرگان",        // گلستان
    "ساری",         // مازندران
    "بجنورد",       // خراسان شمالی
    "بیرجند",       // خراسان جنوبی
    "بوشهر",        // بوشهر
    "ایلام",        // ایلام
    "شهرکرد",       // چهارمحال و بختیاری
    "یاسوج",        // کهگیلویه و بویراحمد
    "سمنان",        // سمنان
];

function CitySelectorModal({ isOpen, onClose, onSelect, selectedCity }) {
    const [query, setQuery] = useState("");
    const [activeCity, setActiveCity] = useState(selectedCity || "همه شهرهای ایران");

    // قفل اسکرول بدنه هنگام باز بودن مودال
    useEffect(() => {
        if (!isOpen) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = original;
        };
    }, [isOpen]);

    // بستن با کلید Escape
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => e.key === "Escape" && onClose?.();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen, onClose]);

    // فیلتر شهرها بر اساس جستجو
    const filteredCities = useMemo(() => {
        const q = query.trim();
        if (!q) return PROVINCE_CAPITALS;
        return PROVINCE_CAPITALS.filter((city) => city.includes(q));
    }, [query]);

    const handleSelect = (city) => {
        setActiveCity(city);
        onSelect?.(city);
        onClose?.();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 p-0 sm:items-center sm:p-4"
            dir="rtl"
            onClick={onClose}
        >
            <div
                className="flex h-full w-full max-w-[720px] flex-col overflow-hidden bg-white shadow-2xl sm:h-auto sm:max-h-[85vh] sm:rounded-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* ===== هدر مودال ===== */}
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6">
                    <h2 className="text-base font-bold text-slate-800 sm:text-lg">
                        شهر مورد نظر خود را انتخاب نمایید
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* ===== جستجو ===== */}
                <div className="px-4 pt-4 sm:px-6">
                    <div className="flex h-12 w-full items-center gap-3 rounded-xl bg-slate-100 px-4 transition focus-within:ring-2 focus-within:ring-orange-300">
                        <Search size={20} className="shrink-0 text-slate-500" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="جستجو ..."
                            className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                            dir="rtl"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery("")}
                                aria-label="پاک کردن"
                                className="text-slate-400 transition hover:text-slate-600"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>

                {/* ===== لیست شهرها ===== */}
                <div className="city-scroll mt-4 flex-1 overflow-y-auto px-4 pb-4 sm:px-6">
                    <div className="grid grid-cols-2 gap-3">
                        {/* گزینه «همه شهرهای ایران» */}
                        <button
                            type="button"
                            onClick={() => handleSelect("همه شهرهای ایران")}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${activeCity === "همه شهرهای ایران"
                                    ? "border-orange-400 bg-orange-50 text-orange-700"
                                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                                }`}
                        >
                            <span className="font-medium">همه شهرهای ایران</span>
                            <MapPin size={16} className="text-slate-400" />
                        </button>

                        {/* مراکز استان‌ها */}
                        {filteredCities.map((city) => (
                            <button
                                key={city}
                                type="button"
                                onClick={() => handleSelect(city)}
                                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${activeCity === city
                                        ? "border-orange-400 bg-orange-50 text-orange-700"
                                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                                    }`}
                            >
                                <span className="font-medium">{city}</span>
                                <MapPin size={16} className="text-slate-400" />
                            </button>
                        ))}

                        {/* حالت خالی */}
                        {filteredCities.length === 0 && (
                            <div className="col-span-2 py-10 text-center text-sm text-slate-400">
                                شهری با این نام پیدا نشد.
                            </div>
                        )}
                    </div>
                </div>

                {/* ===== فوتر ===== */}
                <div className="flex items-center justify-center gap-2 border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:px-6">
                    <Info size={14} className="shrink-0 text-slate-400" />
                    <span>به زودی سایر شهرهای ایران به این لیست اضافه می‌شوند...</span>
                </div>
            </div>

            {/* ===== استایل اسکرول‌بار سفارشی ===== */}
            <style>{`
        .city-scroll {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 transparent;
        }
        .city-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .city-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .city-scroll::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 9999px;
          border: 2px solid transparent;
          background-clip: content-box;
        }
        .city-scroll::-webkit-scrollbar-thumb:hover {
          background-color: #94a3b8;
        }
      `}</style>
        </div>
    );
}

export default CitySelectorModal;
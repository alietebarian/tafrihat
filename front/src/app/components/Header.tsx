import { Link } from "react-router-dom";
import {
  ShoppingBasket,
  UserRound,
  Search,
  MapPin,
  ChevronDown,
  ChevronUp,
  Phone,
  Grid2X2,
  House,
} from "lucide-react";
import { useState } from "react";
import CitySelectorModal from "./CitySelectorModal"; // مسیر فایل مودال را اصلاح کن

function Header() {
  const headerLinks = [
    { name: "صفحه اصلی", link: "/", icon: <House size={18} /> },
    { name: "لیست تفریحات", link: "/activities", icon: <Grid2X2 size={18} /> },
    { name: "تماس با ما", link: "/contact", icon: <Phone size={18} /> },
  ];

  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("همه شهرهای ایران");
  const userToken = sessionStorage.getItem("user")
  const user = userToken ? JSON.parse(userToken) : null

  

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full bg-white shadow-[0_3px_10px_rgba(0,0,0,0.12)]"
        dir="rtl"
      >
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-3 px-4">
          {/* ===== سمت راست: لوگو + ناوبری ===== */}
          <div className="flex min-w-0 items-center gap-6">
            <Link
              to="/"
              className="shrink-0 text-2xl font-black text-orange-600 transition hover:text-orange-700"
            >
              تفریح
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {headerLinks.map((item) => (
                <Link
                  key={item.link}
                  to={item.link}
                  className="flex items-center gap-1.5 whitespace-nowrap text-sm text-slate-700 transition hover:text-orange-600"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* ===== سمت چپ: جستجو + اکشن‌ها ===== */}
          <div className="flex min-w-0 items-center gap-2">
            {/* Search (فقط دسکتاپ/تبلت) */}
            <div className="hidden w-full max-w-[350px] md:block">
              <div className="flex h-11 w-full items-center gap-2 rounded-full bg-slate-100 px-3 transition focus-within:bg-slate-50 focus-within:ring-2 focus-within:ring-orange-200">
                <Search size={20} className="shrink-0 text-slate-600" />

                <input
                  type="text"
                  // placeholder="جستجو در همه شهرهای ایران ..."
                  placeholder={
                    selectedCity == "همه شهرهای ایران" ? "جست و جو در همه شهرهای ایران" : `جست و جو در ${selectedCity}`
                  }
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />

                {/* دکمه انتخاب شهر → باز کردن مودال */}
                <button
                  type="button"
                  onClick={() => setIsCityModalOpen(true)}
                  className="flex shrink-0 items-center gap-1 text-xs text-slate-600 transition hover:text-orange-600"
                >
                  {isCityModalOpen ? (
                    <ChevronUp size={15} />
                  ) : (
                    <ChevronDown size={15} />
                  )}
                  <MapPin size={16} />
                  <span className="hidden max-w-[90px] truncate lg:inline">
                    {selectedCity}
                  </span>
                </button>
              </div>
            </div>
            
            <div className="flex shrink-0 items-center gap-2">
              <Link to="/login">
                <button
                  type="button"
                  aria-label="حساب کاربری"
                  className="flex h-10 w-10 items-center justify-center cursor-pointer rounded-xl bg-slate-200 text-slate-700 transition hover:bg-slate-300 active:scale-95"
                >
                  <UserRound size={21} />
                </button>
              </Link>

              {userToken ? (
                <button
                  type="button"
                  aria-label="حساب کاربری"
                  className="flex h-10 items-center gap-2 rounded-xl bg-rose-600 px-3 text-white transition hover:bg-rose-700 active:scale-95"
                >
                  <UserRound size={18} className="shrink-0" />
                  <span className="max-w-[120px] truncate text-sm font-medium">
                    {user?.fullName}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  aria-label="سبد خرید"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600 text-white transition hover:bg-rose-700 active:scale-95"
                >
                  <ShoppingBasket size={21} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ===== مودال انتخاب شهر ===== */}
      <CitySelectorModal
        isOpen={isCityModalOpen}
        onClose={() => setIsCityModalOpen(false)}
        onSelect={setSelectedCity}
        selectedCity={selectedCity}
      />
    </>
  );
}

export default Header;
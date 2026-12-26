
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
  LogOut,
} from "lucide-react";
import { useState } from "react";
import CitySelectorModal from "./CitySelectorModal";
import { useAuth } from "../../features/context/useAuth";
import { CgProfile } from "react-icons/cg";

function Header() {

  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("همه شهرهای ایران");

  const { isAuthenticated, user, logout } = useAuth();
  const headerLinks = [
    { name: "صفحه اصلی", link: "/", icon: <House size={18} /> },
    { name: "لیست تفریحات", link: "/products", icon: <Grid2X2 size={18} /> },

    ...(isAuthenticated
      ? [
        {
          name: "پروفایل",
          link: "/profile",
          icon: <CgProfile size={18} />,
        },
      ]
      : []
    ),
    { name: "تماس با ما", link: "/contact", icon: <Phone size={18} /> }
  ];

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur"
        dir="rtl"
      >
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4">

          {/* لوگو و ناوبری */}
          <div className="flex min-w-0 items-center gap-6">
            <Link
              to="/"
              className="shrink-0 text-2xl font-black text-brand-600 transition hover:text-brand-700"
            >
              تفریح
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {headerLinks.map((item) => (
                <Link
                  key={item.link}
                  to={item.link}
                  className="flex items-center gap-1.5 whitespace-nowrap text-sm text-slate-700 transition hover:text-brand-600"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* جستجو و اکشن‌ها */}
          <div className="flex min-w-0 items-center gap-2">

            {/* جستجو */}
            <div className="hidden w-full max-w-[350px] md:block">
              <div className="flex h-11 w-full items-center gap-2 rounded-full bg-slate-100 px-3 transition focus-within:bg-slate-50 focus-within:ring-2 focus-within:ring-brand-200">

                <Search size={20} className="shrink-0 text-slate-600" />

                <input
                  type="text"
                  placeholder={
                    selectedCity === "همه شهرهای ایران"
                      ? "جست و جو در همه شهرهای ایران"
                      : `جست و جو در ${selectedCity}`
                  }
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={() => setIsCityModalOpen(true)}
                  className="flex shrink-0 items-center gap-1 text-xs text-slate-600 transition hover:text-brand-600"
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

            {/* اکشن‌ها */}
            <div className="flex shrink-0 items-center gap-2">

              {/* حساب کاربری */}
              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    className="flex h-10 items-center gap-2 rounded-xl bg-brand-600 px-3 text-white transition hover:bg-brand-700 active:scale-95"
                  >
                    <UserRound size={18} />

                    <span className="max-w-[120px] truncate text-sm font-medium">
                      {user?.fullName}
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={logout}
                    aria-label="خروج از حساب کاربری"
                    title="خروج از حساب کاربری"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 active:scale-95"
                  >
                    <LogOut size={20} />
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex h-10 items-center gap-2 rounded-xl bg-brand-600 px-3 text-white transition hover:bg-brand-700 active:scale-95"
                >
                  <UserRound size={19} />
                  <span className="text-sm font-medium">
                    ورود / ثبت‌نام
                  </span>
                </Link>
              )}

              {/* سبد خرید */}
              <Link
                to="/basket"
                aria-label="سبد خرید"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 active:scale-95"
              >
                <ShoppingBasket size={21} />
              </Link>

            </div>
          </div>
        </div>
      </header>

      {/* مودال انتخاب شهر */}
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

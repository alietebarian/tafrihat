
import { useEffect, useState } from "react";
import {
  ChevronUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const contactItems = [
  {
    title: "تلفن مرکزی",
    value: "90008408",
  },
  {
    title: "پشتیبانی",
    value: "09199781894",
  },
  {
    title: "پشتیبانی",
    value: "09199781894",
  },
  {
    title: "نظرات و پیشنهادات (واتس اپ)",
    value: "09193373894",
  },
];

const footerLinks = [
  { title: "صفحه اصلی", to: "/" },
  { title: "لیست تفریحات", to: "/activities" },
  { title: "ارتباط با ما", to: "/contact" },
  { title: "درباره ما", to: "/about" },
  { title: "قوانین و مقررات", to: "/rules" },
  { title: "ثبت نام رایگان مجموعه ها", to: "/business/register" },
  { title: "ورود به پنل تامین کنندگان", to: "/supplier/login" },
  { title: "ورود به پنل نمایندگان", to: "/agents/login" },
];

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer dir="rtl" className="relative mt-10 border-t border-slate-200 bg-white text-slate-600">

      {/* Contact Information */}
      <div className="border-b border-slate-200 bg-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-5 py-5 text-sm">

          {contactItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 whitespace-nowrap"
            >
              <span>{item.title}</span>

              <a
                href={`tel:${item.value}`}
                dir="ltr"
                className="font-medium transition hover:text-brand-600"
              >
                {item.value}
              </a>
            </div>
          ))}

        </div>
      </div>

      {/* Footer Content */}
      <div className="mx-auto max-w-6xl px-5 py-7">

        {/* Navigation Links */}
        <nav className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-4 text-sm">
          {footerLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="whitespace-nowrap transition hover:text-brand-600"
            >
              {link.title}
            </Link>
          ))}
        </nav>

        {/* Address */}
        <p className="mb-5 text-sm leading-7">
          آدرس: جزیره کیش - بلوار میرمهنا - روبروی بازار پارس خلیج -
          مرکز نوآوری کیش - طبقه ۴ - واحد ۴۰ - شرکت رایان سفر نیکان کیش
        </p>

        {/* Copyright */}
        <p className="text-left text-xs" dir="ltr">
          Copyright © 1406 - Tafrihan.com
        </p>

      </div>

      {/* Back To Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="بازگشت به بالای صفحه"
          className="fixed bottom-8 left-7 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-slate-600 text-white shadow-md transition hover:bg-brand-600"
        >
          <ChevronUp size={20} />
        </button>
      )}

    </footer>
  );
}

export default Footer;


import { Link, Outlet } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

function AuthLayout() {
    return (
        <div
            dir="rtl"
            className="min-h-screen bg-[#f7f8fc] flex flex-col"
        >
            {/* Top Bar */}
            <header className="h-16 bg-white border-b border-slate-100 flex items-center">
                <div className="max-w-7xl w-full mx-auto px-5 flex items-center justify-between">
                    <Link
                        to="/"
                        className="text-2xl font-black text-orange-600"
                    >
                        تفریحان
                    </Link>

                    <Link
                        to="/"
                        className="flex items-center gap-2 text-sm text-slate-500 hover:text-orange-600 transition"
                    >
                        <ArrowRight size={17} />
                        بازگشت به صفحه اصلی
                    </Link>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl shadow-[0_10px_50px_rgba(0,0,0,0.06)] overflow-hidden">

                    {/* Form */}
                    <div className="p-6 sm:p-10 lg:p-14 flex items-center">
                        <div className="w-full max-w-md mx-auto">
                            <Outlet />
                        </div>
                    </div>

                    {/* Side Banner */}
                    <div className="hidden md:flex relative bg-gradient-to-br from-orange-500 to-orange-700 p-12 flex-col justify-between text-white overflow-hidden">

                        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border-[40px] border-white/10" />

                        <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full border-[50px] border-white/10" />

                        <div className="relative z-10">
                            <span className="text-3xl font-black">
                                تفریحان
                            </span>

                            <p className="mt-3 text-orange-100 text-sm">
                                تجربه‌ای متفاوت از تفریح و سرگرمی
                            </p>
                        </div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-black leading-relaxed">
                                لحظه‌های خوب
                                <br />
                                از اینجا شروع می‌شوند!
                            </h2>

                            <p className="mt-5 text-sm leading-8 text-orange-100">
                                بهترین تفریحات و سرگرمی‌های شهر خودت را پیدا کن،
                                انتخاب کن و از لحظه‌هایت لذت ببر.
                            </p>
                        </div>

                        <div className="relative z-10 flex items-center gap-2 text-sm text-orange-100">
                            <ShieldCheck size={19} />
                            تجربه‌ای امن و آسان برای رزرو تفریحات
                        </div>

                    </div>
                </div>
            </main>

            {/* Bottom */}
            <footer className="py-5 text-center text-xs text-slate-400">
                تمامی حقوق برای تفریحان محفوظ است.
            </footer>
        </div>
    );
}

export default AuthLayout;

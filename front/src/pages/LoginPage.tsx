
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Phone,
    LockKeyhole,
    Eye,
    EyeOff,
    LogIn,
} from "lucide-react";
import useLogin from "../lib/hooks/auth/useLogin";
import type { LoginRequest } from "../lib/types/types";

function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const loginMutation = useLogin()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget)

        const data: LoginRequest = {
            email: formData.get("email") as string,
            password: formData.get("password") as string
        }

        try {
            await loginMutation.mutateAsync(data);

            navigate("/");
        } catch {
            // خطا توسط loginMutation مدیریت می‌شود
        }
    };


    return (
        <div>
            {/* Heading */}
            <div className="mb-8">
                <span className="inline-flex items-center rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                    خوش آمدید
                </span>

                <h1 className="mt-4 text-2xl font-black text-slate-800">
                    ورود به حساب کاربری
                </h1>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                    برای استفاده از امکانات تفریحان وارد حساب خود شوید.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Phone */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        ایمیل
                    </label>

                    <div className="relative">
                        <Phone
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="email"
                            name="email"
                            required
                            dir="ltr"
                            // pattern="09[0-9]{9}"
                            // maxLength={11}
                            placeholder="test@gmail.com"
                            className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pr-11 pl-4 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        رمز عبور
                    </label>

                    <div className="relative">
                        <LockKeyhole
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            required
                            minLength={6}
                            placeholder="رمز عبور خود را وارد کنید"
                            className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pr-11 pl-12 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                            aria-label="نمایش رمز عبور"
                        >
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                        <input
                            type="checkbox"
                            className="accent-orange-600"
                        />
                        مرا به خاطر بسپار
                    </label>

                    <Link
                        to="/forgot-password"
                        className="text-orange-600 hover:text-orange-700 font-medium"
                    >
                        فراموشی رمز عبور؟
                    </Link>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center gap-2 transition hover:bg-orange-700 active:scale-[0.99] shadow-lg shadow-orange-600/20"
                >
                    <LogIn size={19} />
                    ورود به حساب کاربری
                </button>

            </form>

            {/* Register Link */}
            <div className="mt-8 border-t border-slate-100 pt-6 text-center">
                <p className="text-sm text-slate-500">
                    هنوز حساب کاربری ندارید؟
                    <Link
                        to="/register"
                        className="mr-2 font-bold text-orange-600 hover:text-orange-700"
                    >
                        ثبت نام کنید
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default LoginPage;

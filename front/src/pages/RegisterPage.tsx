
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    UserRound,
    Phone,
    LockKeyhole,
    Eye,
    EyeOff,
    UserPlus,
} from "lucide-react";
import useRegister from "../lib/hooks/auth/useRegister";
import type { RegisterRequest } from "../lib/types/types";
import axios from "axios";

function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate()
    const registerMutation = useRegister()

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setError("");

        const formData = new FormData(e.currentTarget);

        const password = formData.get("password") as string;
        const confirmPassword = formData.get("confirmPassword") as string;

        if (password !== confirmPassword) {
            setError("رمز عبور و تکرار آن یکسان نیستند.");
            return;
        }

        const data: RegisterRequest = {
            firstName: formData.get("firstName") as string,
            lastName: formData.get("lastName") as string,
            email: formData.get("email") as string,
            password,
            phoneNumber: formData.get("phone") as string,
        };

        try {
            await registerMutation.mutateAsync(data);

            navigate("/");
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("Status:", error.response?.status);
                console.log("Response Data:", error.response?.data);
            }

            console.error("Register failed:", error);
        }
    };

    return (
        <div>
            {/* Heading */}
            <div className="mb-7">
                <span className="inline-flex items-center rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                    به تفریحان بپیوندید
                </span>

                <h1 className="mt-4 text-2xl font-black text-slate-800">
                    ایجاد حساب کاربری
                </h1>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                    ثبت نام کنید و به دنیای متنوع تفریحات دسترسی داشته باشید.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Full Name */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        نام
                    </label>

                    <div className="relative">
                        <UserRound
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            name="firstName"
                            required
                            minLength={3}
                            placeholder="نام"
                            className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pr-11 pl-4 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                        />
                    </div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        نام خانوادگی
                    </label>
                    <div className="relative">
                        <UserRound
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            name="lastName"
                            required
                            minLength={3}
                            placeholder="نام خانوادگی"
                            className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pr-11 pl-4 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                        />
                    </div>
                </div>

                {/* Phone */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        شماره موبایل
                    </label>

                    <div className="relative">
                        <Phone
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="tel"
                            name="phone"
                            required
                            dir="ltr"
                            pattern="09[0-9]{9}"
                            maxLength={11}
                            placeholder="09123456789"
                            className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pr-11 pl-4 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                        />
                    </div>
                </div>

                {/* email */}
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
                            placeholder="حداقل ۶ کاراکتر"
                            className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pr-11 pl-12 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            aria-label="نمایش رمز عبور"
                        >
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        تکرار رمز عبور
                    </label>

                    <div className="relative">
                        <LockKeyhole
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            required
                            minLength={6}
                            placeholder="رمز عبور را مجدداً وارد کنید"
                            className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pr-11 pl-12 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                        />

                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            aria-label="نمایش تکرار رمز عبور"
                        >
                            {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                {/* Terms */}
                <label className="flex items-start gap-2 text-xs leading-6 text-slate-500 cursor-pointer">
                    <input
                        type="checkbox"
                        required
                        className="mt-1 accent-orange-600"
                    />

                    <span>
                        با
                        <Link to="/rules" className="mx-1 text-orange-600 font-medium">
                            قوانین و مقررات
                        </Link>
                        و شرایط استفاده از خدمات تفریحان موافقم.
                    </span>
                </label>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center gap-2 transition hover:bg-orange-700 active:scale-[0.99] shadow-lg shadow-orange-600/20"
                >
                    <UserPlus size={19} />
                    ایجاد حساب کاربری
                </button>

            </form>

            {/* Login Link */}
            <div className="mt-7 border-t border-slate-100 pt-6 text-center">
                <p className="text-sm text-slate-500">
                    قبلاً ثبت نام کرده‌اید؟
                    <Link
                        to="/login"
                        className="mr-2 font-bold text-orange-600 hover:text-orange-700"
                    >
                        وارد شوید
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default RegisterPage;

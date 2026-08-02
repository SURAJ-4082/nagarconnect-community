"use client";

import Link from "next/link";

import Image from "next/image";

import { useState, ChangeEvent, FormEvent, useEffect } from "react";

import { FaEye, FaEyeSlash } from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

import toast from "react-hot-toast";

import { useLoginUserMutation } from "@/redux/api/authApi";

import { useRouter } from "next/navigation";

import { useDispatch } from "react-redux";

import { setUser } from "@/redux/features/authSlice";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

type FormType = {
  email: string;
  password: string;
};

type ErrorType = Partial<FormType>;

export default function LoginPage() {
  const { language } = useLanguage();

  const [t, setT] = useState<any>({});

  const [form, setForm] = useState<FormType>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const [showPassword, setShowPassword] = useState(false);

  const [loginUser, { isLoading }] = useLoginUserMutation();

  const router = useRouter();

  const dispatch = useDispatch();

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";

    if (hour < 18) return "Good Afternoon";

    return "Good Evening";
  };

  useEffect(() => {
    async function loadTranslations() {
      setT({
        login: await translateText("Login", language),

        greeting: await translateText(getGreeting(), language),

        welcome: await translateText("Welcome back to Nagar Connect", language),

        email: await translateText("Email", language),

        password: await translateText("Password", language),

        forgotPassword: await translateText("Forgot Password?", language),

        loggingIn: await translateText("Logging in...", language),

        continueGoogle: await translateText("Continue with Google", language),

        noAccount: await translateText("Don't have an account?", language),

        signUp: await translateText("Sign Up", language),

        loginSuccess: await translateText("Login successful", language),

        emailRequired: await translateText("Email required", language),

        invalidEmail: await translateText("Invalid email", language),

        passwordRequired: await translateText("Password required", language),

        fixErrors: await translateText("Please fix the form errors", language),

        loginFailed: await translateText("Login failed", language),

        stronger: await translateText(
          "Building stronger communities together",
          language,
        ),

        platform: await translateText("Issue Reporting Platform", language),
      });
    }

    loadTranslations();
  }, [language]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  const validate = () => {
    const newErrors: ErrorType = {};

    if (!form.email.trim()) {
      newErrors.email = t.emailRequired;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = t.invalidEmail;
    }

    if (!form.password) {
      newErrors.password = t.passwordRequired;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      toast.error(t.fixErrors);

      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await loginUser(form).unwrap();

      dispatch(setUser(res.user));

      toast.success(t.loginSuccess);

      if (res.user.role === "admin") {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/dashboard");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || t.loginFailed);
    }
  };

  const getGoogleUrl = () => {
    if (typeof window === "undefined") {
      return "http://localhost:8000/api/v1/auth/google";
    }

    const hostname = window.location.hostname;

    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return "http://localhost:8000/api/v1/auth/google";
    }

    return `http://${hostname}:8000/api/v1/auth/google`;
  };

  return (
    <div className="min-h-screen flex bg-bluePale dark:bg-[#0f172a] transition-colors">
      {/* LEFT PANEL */}

      <div className="hidden lg:flex w-1/2 bg-navyDark dark:bg-[#020617] text-white p-10 flex-col justify-between border-r border-white/10">
        {/* LOGO */}

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-greenMain rounded-md flex items-center justify-center">
            <span className="text-white text-xl">📍</span>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Nagar Connect</h2>

            <p className="text-sm text-gray-300">{t.platform}</p>
          </div>
        </div>

        {/* IMAGE */}

        <div className="flex justify-center">
          <Image
            src="/assets/registerlogo.png"
            alt="city"
            width={500}
            height={250}
            className="object-contain opacity-90"
          />
        </div>

        {/* FOOTER */}

        <p className="text-center text-sm text-gray-300">{t.stronger}</p>
      </div>

      {/* RIGHT PANEL */}

      <div className="flex w-full lg:w-1/2 items-center justify-center px-4 py-8 sm:p-6">
        <div className="w-full max-w-md rounded-2xl p-5 sm:p-8 shadow-md border bg-white dark:bg-[#111827] border-gray-200 dark:border-gray-700 transition-colors">
          {/* MOBILE LOGO */}

          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-greenMain rounded-md flex items-center justify-center">
              <span className="text-white text-xl">📍</span>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-textDark dark:text-white">
                Nagar Connect
              </h2>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t.platform}
              </p>
            </div>
          </div>

          {/* HEADER */}

          <h1 className="text-2xl sm:text-3xl font-bold text-textDark dark:text-white">
            {t.greeting}
          </h1>

          <p className="mt-2 mb-6 text-sm sm:text-base text-textMuted dark:text-gray-400">
            {t.welcome}
          </p>

          {/* FORM */}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* EMAIL */}

            <div>
              <input
                name="email"
                onChange={handleChange}
                placeholder={t.email}
                className="w-full px-4 py-3 rounded-xl border outline-none transition bg-white dark:bg-[#1f2937] text-textDark dark:text-white border-gray-300 dark:border-gray-700 focus:border-navyMid"
              />

              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* PASSWORD */}

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                onChange={handleChange}
                placeholder={t.password}
                className="w-full px-4 py-3 pr-10 rounded-xl border outline-none transition bg-white dark:bg-[#1f2937] text-textDark dark:text-white border-gray-300 dark:border-gray-700 focus:border-navyMid"
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 cursor-pointer text-gray-400 dark:text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* FORGOT */}

            <div className="text-right">
              <Link
                href="/auth/forgot-password"
                className="text-sm text-navyMid dark:text-blue-400 hover:underline"
              >
                {t.forgotPassword}
              </Link>
            </div>

            {/* BUTTON */}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-navyMid hover:bg-navyDark text-white transition disabled:opacity-70"
            >
              {isLoading ? t.loggingIn : t.login}
            </button>
          </form>

          {/* DIVIDER */}

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />

            <span className="text-sm text-textMuted dark:text-gray-400">
              or
            </span>

            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* GOOGLE */}

          <a
            href={getGoogleUrl()}
            className="flex items-center justify-center gap-3 w-full border rounded-xl py-3 transition text-sm font-medium bg-white dark:bg-[#1f2937] text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-[#273549]"
          >
            <FcGoogle size={20} />

            {t.continueGoogle}
          </a>

          {/* FOOTER */}

          <div className="text-center mt-6">
            <p className="text-sm text-textMuted dark:text-gray-400">
              {t.noAccount}{" "}
              <Link
                href="/auth/register"
                className="font-semibold text-navyMid dark:text-blue-400"
              >
                {t.signUp}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";

import { useState, FormEvent } from "react";

import toast from "react-hot-toast";

import { useForgotPasswordMutation } from "@/redux/api/authApi";

import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email) {
      return toast.error("Email required");
    }

    try {
      const res: any = await forgotPassword({
        email,
      }).unwrap();

      toast.success(res.message);

      localStorage.setItem("resetEmail", email);

      router.push("/auth/reset-password");
    } catch (err: any) {
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex

        bg-bluePale
        dark:bg-[#0f172a]

        transition-colors
      "
    >
      {/* LEFT */}

      <div
        className="
          hidden
          lg:flex

          w-1/2

          bg-navyDark
          dark:bg-[#020617]

          text-white

          p-10

          flex-col
          justify-between

          border-r
          border-white/10
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              w-10
              h-10

              bg-greenMain

              rounded-md

              flex
              items-center
              justify-center
            "
          >
            <span className="text-white text-xl">📍</span>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Nagar Connect</h2>

            <p className="text-sm text-gray-300">Issue Reporting Platform</p>
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/assets/registerlogo.png"
            alt="city"
            width={500}
            height={250}
            className="
              object-contain
              opacity-90
            "
          />
        </div>

        <p className="text-center text-sm text-gray-300">
          Building stronger communities together
        </p>
      </div>

      {/* RIGHT */}

      <div
        className="
          flex
          w-full
          lg:w-1/2

          items-center
          justify-center

          p-6
        "
      >
        <div
          className="
            w-full
            max-w-md

            rounded-2xl

            p-8

            shadow-md

            border

            bg-white
            dark:bg-[#111827]

            border-gray-200
            dark:border-gray-700

            transition-colors
          "
        >
          <h1
            className="
              text-2xl
              font-bold

              text-textDark
              dark:text-white
            "
          >
            Forgot Password
          </h1>

          <p
            className="
              mt-1
              mb-6

              text-textMuted
              dark:text-gray-400
            "
          >
            Enter your email to receive reset code
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="
                w-full

                px-4
                py-2.5

                rounded-xl

                border

                outline-none

                transition

                bg-white
                dark:bg-[#1f2937]

                text-textDark
                dark:text-white

                border-gray-300
                dark:border-gray-700

                focus:border-navyMid
              "
            />

            <button
              type="submit"
              disabled={isLoading}
              className="
                w-full

                py-2.5

                rounded-xl

                bg-navyMid
                hover:bg-navyDark

                text-white

                transition

                disabled:opacity-70
              "
            >
              {isLoading ? "Sending..." : "Send Code"}
            </button>
          </form>

          <div className="text-center mt-6">
            <Link
              href="/auth/login"
              className="
                text-sm

                text-navyMid
                dark:text-blue-400

                hover:underline
              "
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";

import { useState, FormEvent } from "react";

import toast from "react-hot-toast";

import { useResetPasswordMutation } from "@/redux/api/authApi";

import { useRouter } from "next/navigation";

import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function ResetPasswordPage() {
  const [resetCode, setResetCode] = useState("");

  const [password, setPassword] = useState("");

  const [show, setShow] = useState(false);

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!resetCode || !password) {
      return toast.error("All fields required");
    }

    try {
      const res: any = await resetPassword({
        resetCode,
        newPassword: password,
      }).unwrap();

      toast.success(res.message);

      localStorage.removeItem("resetEmail");

      router.push("/auth/login");
    } catch (err: any) {
      toast.error(err?.data?.message || "Reset failed");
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
            Reset Password
          </h1>

          <p
            className="
              mt-1
              mb-6

              text-textMuted
              dark:text-gray-400
            "
          >
            Enter code and new password
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              value={resetCode}
              onChange={(e) => setResetCode(e.target.value)}
              placeholder="6 digit code"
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

            <div className="relative">
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New Password"
                className="
                  w-full

                  px-4
                  py-2.5
                  pr-10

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

              <span
                onClick={() => setShow(!show)}
                className="
                  absolute
                  right-3
                  top-3

                  cursor-pointer

                  text-gray-400
                  dark:text-gray-500
                "
              >
                {show ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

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
              {isLoading ? "Resetting..." : "Reset Password"}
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

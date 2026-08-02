"use client";

import { useState, useRef } from "react";

import { useActivateUserMutation } from "@/redux/api/authApi";

import toast from "react-hot-toast";

import { useRouter } from "next/navigation";

import { FaShieldAlt } from "react-icons/fa";

export default function ActivationPage() {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const [activateUser, { isLoading }] = useActivateUserMutation();

  const router = useRouter();

  /*
    HANDLE INPUT
  */

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value;

    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  /*
    HANDLE BACKSPACE
  */

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  /*
    VERIFY
  */

  const handleVerify = async () => {
    const code = otp.join("");

    const token = localStorage.getItem("activationToken");

    if (code.length !== 6) {
      return toast.error("Enter complete 6 digit code");
    }

    try {
      await activateUser({
        activation_token: token,

        activation_code: code,
      }).unwrap();

      toast.success("Account activated");

      localStorage.removeItem("activationToken");

      router.push("/auth/login");
    } catch (err: any) {
      toast.error(err?.data?.message || "Invalid code");
    }
  };

  return (
    <div
      className="
        min-h-screen

        flex
        items-center
        justify-center

        px-4

        bg-bluePale
        dark:bg-[#0f172a]

        transition-colors
      "
    >
      <div
        className="
          w-full
          max-w-md

          rounded-2xl

          p-8

          text-center

          shadow-md

          border

          bg-white
          dark:bg-[#111827]

          border-gray-200
          dark:border-gray-700

          transition-colors
        "
      >
        {/* ICON */}

        <div className="flex justify-center mb-4">
          <div
            className="
              w-14
              h-14

              rounded-full

              flex
              items-center
              justify-center

              text-xl

              bg-navyMid
              text-white
            "
          >
            <FaShieldAlt />
          </div>
        </div>

        {/* TITLE */}

        <h2
          className="
            text-2xl
            font-bold

            text-textDark
            dark:text-white
          "
        >
          Verify Your Account
        </h2>

        <p
          className="
            mt-2
            mb-6

            text-sm

            text-textMuted
            dark:text-gray-400
          "
        >
          Enter the 6 digit code sent to your email
        </p>

        {/* OTP */}

        <div className="flex justify-between gap-2 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              value={digit}
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="
                  w-12
                  h-12

                  text-center
                  text-lg
                  font-semibold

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
                  focus:ring-2
                  focus:ring-navyMid/20
                "
            />
          ))}
        </div>

        {/* BUTTON */}

        <button
          onClick={handleVerify}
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
          {isLoading ? "Verifying..." : "Verify OTP"}
        </button>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";

import { useState, ChangeEvent, FormEvent } from "react";

import { FaEye, FaEyeSlash } from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

import toast from "react-hot-toast";

import { useRegisterUserMutation } from "@/redux/api/authApi";

import { useRouter } from "next/navigation";

type FormType = {
  fullName: string;
  username: string;
  email: string;
  address: string;
  mobile: string;
  nid: string;
  password: string;
  confirmPassword: string;
};

type ErrorType = Partial<FormType>;

export default function RegisterPage() {
  const [form, setForm] = useState<FormType>({
    fullName: "",
    username: "",
    email: "",
    address: "",
    mobile: "",
    nid: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const router = useRouter();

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

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full name required";
    }

    if (!form.username.trim()) {
      newErrors.username = "Username required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.address.trim()) {
      newErrors.address = "Address required";
    }

    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile required";
    }

    if (!form.nid.trim()) {
      newErrors.nid = "NID required";
    }

    if (!form.password) {
      newErrors.password = "Password required";
    } else if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      toast.error("Please fix the form errors");

      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const payload = {
        fullName: form.fullName,

        userName: form.username,

        email: form.email,

        address: form.address,

        phoneNumber: form.mobile,

        nidNumber: form.nid,

        password: form.password,

        confirmPassword: form.confirmPassword,
      };

      const res: any = await registerUser(payload).unwrap();

      toast.success(res.message);

      localStorage.setItem("activationToken", res.activationToken);

      router.push("/auth/activation");
    } catch (err: any) {
      toast.error(err?.data?.message || "Registration failed");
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
            max-w-xl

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
            Create Account
          </h1>

          <p
            className="
              mt-1
              mb-6

              text-textMuted
              dark:text-gray-400
            "
          >
            Join the community
          </p>

          {/* GOOGLE */}

          <a
            href="http://localhost:8000/api/v1/auth/google"
            className="
              flex
              items-center
              justify-center
              gap-3

              w-full

              border

              rounded-xl

              py-2.5

              mb-5

              transition

              text-sm
              font-medium

              bg-white
              dark:bg-[#1f2937]

              text-gray-700
              dark:text-gray-200

              border-gray-300
              dark:border-gray-700

              hover:bg-gray-50
              dark:hover:bg-[#273549]
            "
          >
            <FcGoogle size={20} />
            Sign up with Google
          </a>

          {/* DIVIDER */}

          <div className="flex items-center gap-3 mb-5">
            <div
              className="
                flex-1
                h-px

                bg-gray-200
                dark:bg-gray-700
              "
            />

            <span
              className="
                text-sm

                text-textMuted
                dark:text-gray-400
              "
            >
              or sign up with email
            </span>

            <div
              className="
                flex-1
                h-px

                bg-gray-200
                dark:bg-gray-700
              "
            />
          </div>

          {/* FORM */}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  name="fullName"
                  type="text"
                  onChange={handleChange}
                  placeholder="Full Name"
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

                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <input
                  name="username"
                  type="text"
                  onChange={handleChange}
                  placeholder="Username"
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

                {errors.username && (
                  <p className="text-red-500 text-xs mt-1">{errors.username}</p>
                )}
              </div>
            </div>

            <div>
              <input
                name="email"
                onChange={handleChange}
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

              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                name="address"
                onChange={handleChange}
                placeholder="Address"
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

              {errors.address && (
                <p className="text-red-500 text-xs mt-1">{errors.address}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  name="mobile"
                  onChange={handleChange}
                  placeholder="Mobile Number"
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

                {errors.mobile && (
                  <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
                )}
              </div>

              <div>
                <input
                  name="nid"
                  onChange={handleChange}
                  placeholder="NID Number"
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

                {errors.nid && (
                  <p className="text-red-500 text-xs mt-1">{errors.nid}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* PASSWORD */}

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  onChange={handleChange}
                  placeholder="Password"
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
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute
                    right-3
                    top-3

                    cursor-pointer

                    text-gray-400
                    dark:text-gray-500
                  "
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>

                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                )}
              </div>

              {/* CONFIRM */}

              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  onChange={handleChange}
                  placeholder="Confirm Password"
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
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="
                    absolute
                    right-3
                    top-3

                    cursor-pointer

                    text-gray-400
                    dark:text-gray-500
                  "
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </span>

                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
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
              {isLoading ? "Creating..." : "Create Account"}
            </button>
          </form>

          <div className="text-center mt-6">
            <p
              className="
                text-sm

                text-textMuted
                dark:text-gray-400
              "
            >
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="
                  font-semibold

                  text-navyMid
                  dark:text-blue-400
                "
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

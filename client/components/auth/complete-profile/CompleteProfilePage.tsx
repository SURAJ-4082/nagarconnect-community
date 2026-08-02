"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useCompleteGoogleProfileMutation } from "@/redux/api/authApi";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/features/authSlice";

type FormType = {
  userName: string;
  address: string;
  phoneNumber: string;
  nidNumber: string;
};

type ErrorType = Partial<FormType>;

export default function CompleteProfilePage() {
  const [form, setForm] = useState<FormType>({
    userName: "",
    address: "",
    phoneNumber: "",
    nidNumber: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});
  const [completeProfile, { isLoading }] = useCompleteGoogleProfileMutation();
  const router = useRouter();
  const dispatch = useDispatch();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = (): boolean => {
    const newErrors: ErrorType = {};
    if (!form.userName.trim()) newErrors.userName = "Username required";
    if (!form.address.trim()) newErrors.address = "Address required";
    if (!form.phoneNumber.trim())
      newErrors.phoneNumber = "Phone number required";
    if (!form.nidNumber.trim()) newErrors.nidNumber = "NID number required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res: any = await completeProfile(form).unwrap();
      dispatch(setUser(res.user));
      toast.success("Profile completed!");
      router.replace("/dashboard");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to complete profile");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bluePale p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-textDark">
          Complete Your Profile
        </h1>
        <p className="text-textMuted mt-1 mb-6">
          A few more details to get you started
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              name="userName"
              onChange={handleChange}
              className="input w-full"
              placeholder="Username"
            />
            {errors.userName && (
              <p className="text-red-500 text-xs">{errors.userName}</p>
            )}
          </div>

          <div>
            <input
              name="address"
              onChange={handleChange}
              className="input w-full"
              placeholder="Address"
            />
            {errors.address && (
              <p className="text-red-500 text-xs">{errors.address}</p>
            )}
          </div>

          <div>
            <input
              name="phoneNumber"
              onChange={handleChange}
              className="input w-full"
              placeholder="Phone Number"
            />
            {errors.phoneNumber && (
              <p className="text-red-500 text-xs">{errors.phoneNumber}</p>
            )}
          </div>

          <div>
            <input
              name="nidNumber"
              onChange={handleChange}
              className="input w-full"
              placeholder="NID Number"
            />
            {errors.nidNumber && (
              <p className="text-red-500 text-xs">{errors.nidNumber}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-navyMid text-white py-2.5 rounded-lg hover:bg-navyDark transition disabled:opacity-70"
          >
            {isLoading ? "Saving..." : "Complete Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}

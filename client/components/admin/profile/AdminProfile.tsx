"use client";

import { useState, useRef, ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  useGetMeQuery,
  useUpdateUserInfoMutation,
  useUpdatePasswordMutation,
  useUpdateAvatarMutation,
} from "@/redux/api/authApi";
import { setUser } from "@/redux/features/authSlice";
import Image from "next/image";
import toast from "react-hot-toast";
import {
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdVerified,
  MdAdminPanelSettings,
  MdEdit,
  MdCheck,
  MdClose,
  MdCamera,
  MdLock,
  MdPeople,
  MdReport,
  MdWarning,
} from "react-icons/md";
import { useGetAdminStatsQuery } from "@/redux/api/adminApi";

export default function AdminProfile() {
  const dispatch = useDispatch();
  const reduxUser = useSelector((state: RootState) => state.auth.user);
  const { data, refetch } = useGetMeQuery(undefined);
  const user = data?.user || reduxUser;

  const { data: statsData } = useGetAdminStatsQuery(undefined);

  const [updateUserInfo, { isLoading: updatingInfo }] =
    useUpdateUserInfoMutation();
  const [updatePassword, { isLoading: updatingPassword }] =
    useUpdatePasswordMutation();
  const [updateAvatar] = useUpdateAvatarMutation();

  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const originalValue = useRef("");

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const fileRef = useRef<HTMLInputElement>(null);

  const getInitials = (name: string) =>
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "AD";

  const startEdit = (field: string, value: string) => {
    setEditingField(field);
    setEditValue(value);
    originalValue.current = value;
  };

  const cancelEdit = () => {
    setEditingField(null);
    setEditValue("");
  };

  const hasChanged = editValue.trim() !== originalValue.current.trim();

  const saveEdit = async () => {
    if (!hasChanged) return;
    try {
      const res: any = await updateUserInfo({ fullName: editValue }).unwrap();
      dispatch(setUser(res.user));
      refetch();
      toast.success("Name updated");
      setEditingField(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Update failed");
    }
  };

  const handleAvatarChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const res: any = await updateAvatar({
          avatar: reader.result as string,
        }).unwrap();
        dispatch(setUser(res.user));
        refetch();
        toast.success("Avatar updated");
      } catch (err: any) {
        toast.error(err?.data?.message || "Avatar update failed");
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePasswordSubmit = async () => {
    if (!passwordForm.oldPassword || !passwordForm.newPassword) {
      toast.error("All fields required");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      await updatePassword({
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
      }).unwrap();
      toast.success("Password updated");
      setShowPasswordForm(false);
      setPasswordForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update password");
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-textDark">Admin Profile</h1>
        <p className="text-sm text-textMuted mt-0.5">
          Manage your account and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── LEFT CARD ── */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="relative mb-4">
            <div className="relative w-24 h-24 rounded-full overflow-hidden bg-navyDark flex items-center justify-center">
              {user.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user.fullName}
                  fill
                  className="object-cover"
                />
              ) : (
                <span className="text-white text-2xl font-bold">
                  {getInitials(user.fullName)}
                </span>
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-0 right-0 w-7 h-7 bg-navyMid rounded-full flex items-center justify-center text-white hover:bg-navyDark transition cursor-pointer"
            >
              <MdCamera size={14} />
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileRef}
              className="hidden"
              onChange={handleAvatarChange}
            />
          </div>

          {/* Name inline edit */}
          <div className="flex items-center justify-center gap-2 mb-1">
            {editingField === "fullName" ? (
              <>
                <input
                  autoFocus
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="border-b border-navyMid outline-none text-center text-lg font-semibold w-40"
                />
                <button
                  onClick={saveEdit}
                  disabled={!hasChanged || updatingInfo}
                  className="text-green-500 disabled:opacity-30 cursor-pointer"
                >
                  <MdCheck size={18} />
                </button>
                <button
                  onClick={cancelEdit}
                  className="text-red-400 cursor-pointer"
                >
                  <MdClose size={18} />
                </button>
              </>
            ) : (
              <>
                <span className="text-lg font-semibold text-textDark">
                  {user.fullName}
                </span>
                <button
                  onClick={() => startEdit("fullName", user.fullName)}
                  className="text-gray-400 hover:text-navyMid transition cursor-pointer"
                >
                  <MdEdit size={14} />
                </button>
              </>
            )}
          </div>

          {/* Role badge */}
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-600 mb-5">
            <MdAdminPanelSettings size={13} />
            Administrator
          </span>

          {/* Info rows */}
          <div className="w-full space-y-3 text-sm text-left">
            <InfoRow icon={<MdEmail size={16} />} value={user.email} />
            <InfoRow
              icon={<MdPhone size={16} />}
              value={user.phoneNumber || "Not provided"}
            />
            <InfoRow
              icon={<MdLocationOn size={16} />}
              value={user.address || "Not provided"}
            />
            <InfoRow
              icon={<MdVerified size={16} />}
              value={user.isVerified ? "Verified Account" : "Not Verified"}
            />
          </div>

          {/* Password */}
          {!user.googleId && (
            <div className="w-full mt-5">
              {!showPasswordForm ? (
                <button
                  onClick={() => setShowPasswordForm(true)}
                  className="w-full flex items-center justify-center gap-2 bg-navyDark text-white py-2 rounded-lg text-sm hover:opacity-90 transition cursor-pointer"
                >
                  <MdLock size={15} />
                  Change Password
                </button>
              ) : (
                <div className="space-y-2 text-left">
                  <p className="text-sm font-medium text-textDark">
                    Change Password
                  </p>
                  {["oldPassword", "newPassword", "confirmPassword"].map(
                    (field) => (
                      <input
                        key={field}
                        type="password"
                        placeholder={
                          field === "oldPassword"
                            ? "Current password"
                            : field === "newPassword"
                              ? "New password"
                              : "Confirm new password"
                        }
                        value={passwordForm[field as keyof typeof passwordForm]}
                        onChange={(e) =>
                          setPasswordForm((p) => ({
                            ...p,
                            [field]: e.target.value,
                          }))
                        }
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-navyMid"
                      />
                    ),
                  )}
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={handlePasswordSubmit}
                      disabled={updatingPassword}
                      className="flex-1 bg-navyDark text-white py-2 rounded-lg text-sm hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    >
                      {updatingPassword ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={() => {
                        setShowPasswordForm(false);
                        setPasswordForm({
                          oldPassword: "",
                          newPassword: "",
                          confirmPassword: "",
                        });
                      }}
                      className="flex-1 border border-gray-200 py-2 rounded-lg text-sm hover:bg-gray-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-textDark mb-5">
              Platform Overview
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <StatCard
                icon={<MdPeople size={26} className="text-blue-500" />}
                bg="bg-blue-50"
                value={statsData?.totalUsers ?? 0}
                label="Total Users"
              />
              <StatCard
                icon={<MdReport size={26} className="text-purple-500" />}
                bg="bg-purple-50"
                value={statsData?.totalIssues ?? 0}
                label="Total Issues"
              />
              <StatCard
                icon={<MdWarning size={26} className="text-red-400" />}
                bg="bg-red-50"
                value={statsData?.overdueIssues ?? 0}
                label="Overdue"
              />
            </div>
          </div>

          {/* Account Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-textDark mb-4">
              Account Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <DetailCard label="Full Name" value={user.fullName} />
              <DetailCard label="Username" value={user.userName || "—"} />
              <DetailCard label="Email" value={user.email} />
              <DetailCard
                label="Phone"
                value={user.phoneNumber || "Not provided"}
              />
              <DetailCard
                label="Address"
                value={user.address || "Not provided"}
              />
              <DetailCard
                label="NID Number"
                value={user.nidNumber || "Not provided"}
              />
              <DetailCard
                label="Account Status"
                value={user.isVerified ? "Verified" : "Unverified"}
              />
              <DetailCard
                label="Member Since"
                value={new Date(user.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Sub components ──

function InfoRow({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-3 text-gray-600">
      <span className="text-navyMid flex-shrink-0">{icon}</span>
      <span className="text-sm truncate">{value}</span>
    </div>
  );
}

function StatCard({
  icon,
  bg,
  value,
  label,
}: {
  icon: React.ReactNode;
  bg: string;
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`w-14 h-14 ${bg} rounded-full flex items-center justify-center`}
      >
        {icon}
      </div>
      <span className="text-2xl font-bold text-textDark">{value}</span>
      <span className="text-xs text-textMuted">{label}</span>
    </div>
  );
}

function DetailCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <p className="text-xs text-textMuted mb-0.5">{label}</p>
      <p className="text-sm font-medium text-textDark">{value}</p>
    </div>
  );
}

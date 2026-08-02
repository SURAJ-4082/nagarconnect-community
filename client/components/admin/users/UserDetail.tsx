"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useGetSingleUserQuery } from "@/redux/api/adminApi";
import {
  MdPerson,
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdVerified,
  MdArrowBack,
  MdAdminPanelSettings,
  MdCreditCard,
} from "react-icons/md";

export default function UserDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { data, isLoading } = useGetSingleUserQuery(id as string);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-64 text-textMuted">
        Loading user...
      </div>
    );

  if (!data?.user)
    return (
      <div className="text-center py-16 text-textMuted">User not found</div>
    );

  const user = data.user;

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-textMuted hover:text-textDark transition cursor-pointer"
      >
        <MdArrowBack size={18} />
        Back to Users
      </button>

      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-start gap-5">
          {/* Avatar */}
          <div className="relative w-20 h-20 flex-shrink-0">
            {user.avatar ? (
              <Image
                src={user.avatar}
                alt={user.fullName}
                fill
                className="rounded-full object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-navyMid/10 flex items-center justify-center">
                <MdPerson size={36} className="text-navyMid" />
              </div>
            )}
          </div>

          {/* Basic Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-textDark">
                {user.fullName}
              </h2>
              {user.isVerified && (
                <MdVerified size={18} className="text-blue-500" />
              )}
              <span
                className={`ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                  user.role === "admin"
                    ? "bg-purple-50 text-purple-600"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {user.role === "admin" ? (
                  <MdAdminPanelSettings size={12} />
                ) : (
                  <MdPerson size={12} />
                )}
                {user.role}
              </span>
            </div>

            {user.userName && (
              <p className="text-sm text-textMuted mt-0.5">@{user.userName}</p>
            )}

            <p className="text-xs text-textMuted mt-2">
              Joined{" "}
              {new Date(user.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InfoCard
          icon={<MdEmail size={18} className="text-blue-500" />}
          label="Email"
          value={user.email}
        />
        <InfoCard
          icon={<MdPhone size={18} className="text-green-500" />}
          label="Phone Number"
          value={user.phoneNumber || "Not provided"}
        />
        <InfoCard
          icon={<MdLocationOn size={18} className="text-red-400" />}
          label="Address"
          value={user.address || "Not provided"}
        />
        <InfoCard
          icon={<MdCreditCard size={18} className="text-amber-500" />}
          label="NID Number"
          value={user.nidNumber || "Not provided"}
        />
        <InfoCard
          icon={<MdVerified size={18} className="text-teal-500" />}
          label="Verification Status"
          value={user.isVerified ? "Verified" : "Not Verified"}
        />
        <InfoCard
          icon={<MdPerson size={18} className="text-purple-500" />}
          label="Profile Complete"
          value={user.isProfileComplete ? "Yes" : "No"}
        />
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-start gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-xs text-textMuted">{label}</p>
        <p className="text-sm font-medium text-textDark mt-0.5">{value}</p>
      </div>
    </div>
  );
}

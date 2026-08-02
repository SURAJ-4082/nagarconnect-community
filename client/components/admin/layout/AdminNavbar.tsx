"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { FaShieldAlt } from "react-icons/fa";
import NotificationDropdown from "@/components/shared/NotificationDropdown";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminNavbar() {
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();

  const initials =
    user?.fullName
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "AD";

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <p className="text-sm text-gray-400">
        Welcome back,{" "}
        <span className="font-medium text-textDark">{user?.fullName}</span>
      </p>

      <div className="flex items-center gap-4">
        <NotificationDropdown redirectPath="/admin/notifications" />

        <button
          onClick={() => router.push("/admin/profile")}
          className="flex items-center gap-2 hover:opacity-80 transition cursor-pointer"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-navyDark text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
            {user?.avatar ? (
              <Image
                src={user.avatar}
                alt={user.fullName}
                fill
                className="object-cover"
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-medium text-textDark leading-none">
              {user?.fullName}
            </p>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <FaShieldAlt size={10} className="text-greenMain" />
              Administrator
            </p>
          </div>
        </button>
      </div>
    </header>
  );
}

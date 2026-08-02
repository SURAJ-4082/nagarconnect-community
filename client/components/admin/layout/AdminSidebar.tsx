"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/features/authSlice";
import { useLogoutUserMutation } from "@/redux/api/authApi";
import {
  MdDashboard,
  MdPeople,
  MdReport,
  MdSettings,
  MdLogout,
  MdNotifications,
  MdAnalytics,
} from "react-icons/md";
import { FaShieldAlt } from "react-icons/fa";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: MdDashboard },
  { label: "All Issues", href: "/admin/issues", icon: MdReport },
  { label: "Manage Users", href: "/admin/users", icon: MdPeople },
  { label: "Analytics", href: "/admin/analytics", icon: MdAnalytics },
  {
    label: "Notifications",
    href: "/admin/notifications",
    icon: MdNotifications,
  },
  { label: "Settings", href: "/admin/settings", icon: MdSettings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const [logoutUser] = useLogoutUserMutation();

  const handleLogout = async () => {
    await logoutUser(undefined);
    dispatch(logout());
    router.replace("/auth/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-navyDark text-white flex flex-col">
      {/* LOGO */}
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-greenMain rounded-md flex items-center justify-center">
            <FaShieldAlt size={14} />
          </div>
          <div>
            <p className="font-bold text-sm leading-none">NagarConnect</p>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                active
                  ? "bg-white/10 text-white font-medium"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* LOGOUT */}
      <div className="px-3 py-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:bg-white/5 hover:text-white transition w-full"
        >
          <MdLogout size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

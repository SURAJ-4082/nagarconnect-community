"use client";

import { useSelector } from "react-redux";

import { RootState } from "@/redux/store";

import { useRouter } from "next/navigation";

import { useEffect } from "react";

import Sidebar from "@/components/dashboard/Sidebar";

import Navbar from "@/components/layout/Navbar";

import { useSidebar } from "@/context/SidebarContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useSelector((state: RootState) => state.auth.user);

  const isInitialized = useSelector(
    (state: RootState) => state.auth.isInitialized,
  );

  const router = useRouter();

  const { collapsed } = useSidebar();

  useEffect(() => {
    if (!isInitialized) return;

    if (!user) {
      router.replace("/auth/login");
    }
  }, [user, isInitialized, router]);

  if (!isInitialized) return null;

  if (!user) return null;

  return (
    <div
      className="
        min-h-screen
        bg-[#e8f1fb]
        dark:bg-[#0f172a]
        transition-colors
        duration-300
      "
    >
      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <main
        className={`
          min-h-screen
          transition-all
          duration-300

          ${collapsed ? "lg:pl-[80px]" : "lg:pl-[256px]"}
        `}
      >
        {/* NAVBAR */}

        <Navbar />

        {/* PAGE */}

        <div
          className="
            p-4
            sm:p-6

            pt-24
            lg:pt-6

            text-textDark
            dark:text-white

            transition-colors
            duration-300
          "
        >
          {children}
        </div>
      </main>
    </div>
  );
}

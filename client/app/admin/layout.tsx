"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AdminSidebar from "@/components/admin/layout/AdminSidebar";
import AdminNavbar from "@/components/admin/layout/AdminNavbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useSelector((state: RootState) => state.auth.user);
  const isInitialized = useSelector(
    (state: RootState) => state.auth.isInitialized,
  );
  const router = useRouter();

  useEffect(() => {
    if (!isInitialized) return;
    if (!user) {
      router.replace("/auth/login");
      return;
    }
    // Non-admin users get kicked out immediately
    if (user.role !== "admin") {
      router.replace("/dashboard");
    }
  }, [user, isInitialized, router]);

  if (!isInitialized) return null;
  if (!user || user.role !== "admin") return null;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminNavbar />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

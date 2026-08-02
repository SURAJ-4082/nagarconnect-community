"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, logout } from "@/redux/features/authSlice";
import { useGetMeQuery } from "@/redux/api/authApi";
import { useRouter, usePathname } from "next/navigation";

export default function AppInitializer() {
  const dispatch = useDispatch();

  const router = useRouter();

  const pathname = usePathname();

  const { data, isSuccess, isError } = useGetMeQuery(undefined);

  /*
    THEME INITIALIZER
  */

  useEffect(() => {
    const savedTheme = localStorage.getItem("nagarconnect-theme");

    const root = document.documentElement;

    root.classList.remove("light", "dark");

    if (savedTheme === "dark") {
      root.classList.add("dark");
    } else if (savedTheme === "light") {
      root.classList.add("light");
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;

      root.classList.add(prefersDark ? "dark" : "light");
    }
  }, []);

  /*
    AUTH INITIALIZER
  */

  useEffect(() => {
    if (isSuccess && data?.user) {
      dispatch(setUser(data.user));

      const role = data.user.role;

      // ADMIN trying to access USER dashboard
      if (role === "admin" && pathname.startsWith("/dashboard")) {
        router.replace("/admin/dashboard");
      }

      // USER trying to access ADMIN panel
      if (role === "user" && pathname.startsWith("/admin")) {
        router.replace("/dashboard");
      }
    }

    if (isError) {
      dispatch(logout());
    }
  }, [isSuccess, isError, data, dispatch, pathname, router]);

  return null;
}

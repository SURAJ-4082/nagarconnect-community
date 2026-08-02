"use client";

import Link from "next/link";

import {
  FaHome,
  FaFileAlt,
  FaList,
  FaGlobe,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useLogoutUserMutation } from "@/redux/api/authApi";

import { useDispatch } from "react-redux";

import { logout } from "@/redux/features/authSlice";

import { usePathname, useRouter } from "next/navigation";

import { useGetMeQuery } from "@/redux/api/authApi";

import { useEffect, useState } from "react";

import { useLanguage } from "@/context/LanguageContext";

import { useSidebar } from "@/context/SidebarContext";

import { translateText } from "@/utils/translateText";

const navItems = [
  {
    href: "/dashboard",
    key: "dashboard",
    text: "Dashboard",
    icon: FaHome,
  },

  {
    href: "/dashboard/submit-issue",
    key: "submitIssue",
    text: "Submit Issue",
    icon: FaFileAlt,
  },

  {
    href: "/dashboard/my-reports",
    key: "myReports",
    text: "My Reports",
    icon: FaList,
  },

  {
    href: "/dashboard/public-issues",
    key: "publicIssues",
    text: "Public Issues",
    icon: FaGlobe,
  },

  {
    href: "/dashboard/notifications",
    key: "notifications",
    text: "Notifications",
    icon: FaBell,
  },

  {
    href: "/dashboard/settings",
    key: "settings",
    text: "Settings",
    icon: FaCog,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const router = useRouter();

  const dispatch = useDispatch();

  const { data } = useGetMeQuery(undefined);

  const [logoutUser] = useLogoutUserMutation();

  const { language } = useLanguage();

  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    dashboard: "",
    submitIssue: "",
    myReports: "",
    publicIssues: "",
    notifications: "",
    settings: "",
    logout: "",
    communityPlatform: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        dashboard: await translateText("Dashboard", language),

        submitIssue: await translateText("Submit Issue", language),

        myReports: await translateText("My Reports", language),

        publicIssues: await translateText("Public Issues", language),

        notifications: await translateText("Notifications", language),

        settings: await translateText("Settings", language),

        logout: await translateText("Logout", language),

        communityPlatform: await translateText("Community Platform", language),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    CLOSE MOBILE SIDEBAR ON DESKTOP
  */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [setMobileOpen]);

  /*
    ACTIVE ROUTE
  */

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      {/* MOBILE MENU BUTTON */}

      <button
        onClick={() => setMobileOpen(true)}
        className="
          lg:hidden

          fixed
          top-4
          left-4

          z-[100]

          w-11
          h-11

          rounded-xl

          flex
          items-center
          justify-center

          bg-white
          dark:bg-[#1f2937]

          border
          border-gray-200
          dark:border-gray-700

          text-textDark
          dark:text-white

          shadow-md
        "
      >
        <FaBars className="text-xl" />
      </button>

      {/* OVERLAY */}

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="
            fixed
            inset-0

            z-40

            bg-black/50

            lg:hidden
          "
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`
          fixed
          top-0
          left-0

          z-50

          h-screen

          flex
          flex-col
          justify-between

          border-r

          bg-white
          dark:bg-[#0f172a]

          border-gray-200
          dark:border-gray-800

          transition-all
          duration-300

          ${collapsed ? "w-[80px]" : "w-[256px]"}

          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* TOP */}

        <div>
          {/* HEADER */}

          <div
            className={`
              h-16
              px-4

              border-b

              border-gray-200
              dark:border-gray-800

              flex
              items-center

              ${collapsed ? "justify-center" : "justify-between"}
            `}
          >
            {!collapsed && (
              <div>
                <h2
                  className="
                    text-textDark
                    dark:text-white

                    font-bold
                    text-xl
                  "
                >
                  NagarConnect
                </h2>

                <p
                  className="
                    text-xs

                    text-textMuted
                    dark:text-gray-400
                  "
                >
                  {translatedTexts.communityPlatform}
                </p>
              </div>
            )}

            {/* DESKTOP TOGGLE */}

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="
                hidden
                lg:flex

                text-textDark
                dark:text-white

                text-xl
              "
            >
              <FaBars />
            </button>

            {/* MOBILE CLOSE */}

            <button
              onClick={() => setMobileOpen(false)}
              className="
                lg:hidden

                text-textDark
                dark:text-white

                text-xl
              "
            >
              <FaTimes />
            </button>
          </div>

          {/* NAVIGATION */}

          <nav className="p-3 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    flex
                    items-center
                    gap-3

                    px-4
                    py-3

                    rounded-xl

                    transition-all

                    ${
                      active
                        ? "bg-blue-700 text-white"
                        : `
                          text-textMuted
                          dark:text-gray-300

                          hover:bg-gray-100
                          dark:hover:bg-white/10

                          hover:text-textDark
                          dark:hover:text-white
                        `
                    }

                    ${collapsed ? "justify-center" : ""}
                  `}
                >
                  <Icon className="text-lg shrink-0" />

                  {!collapsed && (
                    <span className="text-sm font-medium">
                      {translatedTexts[item.key]}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* FOOTER */}

        <div
          className="
            p-4

            border-t

            border-gray-200
            dark:border-gray-800
          "
        >
          {!collapsed && (
            <p
              className="
                text-textDark
                dark:text-white

                font-medium
                mb-4
              "
            >
              {data?.user?.fullName || "User"}
            </p>
          )}

          <button
            onClick={async () => {
              try {
                await logoutUser(undefined).unwrap();

                dispatch(logout());

                router.push("/");
              } catch (err) {
                console.log(err);
              }
            }}
            className="
              flex
              items-center
              gap-3

              text-red-500
              hover:text-red-400

              transition
            "
          >
            <FaSignOutAlt />

            {!collapsed && <span>{translatedTexts.logout}</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

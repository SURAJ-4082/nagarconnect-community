"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { useSelector } from "react-redux";

import { RootState } from "@/redux/store";

import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";

import { useGetMeQuery } from "@/redux/api/authApi";

import { useRouter, usePathname } from "next/navigation";

import NotificationDropdown from "@/components/shared/NotificationDropdown";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

function NavAvatar({ user }: { user: any }) {
  const [broken, setBroken] = useState(false);

  const initials =
    user?.fullName
      ?.split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  if (user?.avatar && !broken) {
    return (
      <img
        src={user.avatar}
        alt={user.fullName}
        onError={() => setBroken(true)}
        className="
          w-8
          h-8
          rounded-full
          object-cover
          ring-2
          ring-greenMain
          transition-transform
          duration-200
          hover:scale-110
          cursor-pointer
        "
      />
    );
  }

  if (user?.fullName) {
    return (
      <div
        className="
          w-8
          h-8
          rounded-full
          bg-navyDark
          text-white
          text-xs
          font-semibold
          flex
          items-center
          justify-center
          ring-2
          ring-greenMain
          transition-transform
          duration-200
          hover:scale-110
          cursor-pointer
        "
      >
        {initials}
      </div>
    );
  }

  return (
    <FaUserCircle
      className="
        text-2xl
        text-green-600
        cursor-pointer
        transition-transform
        duration-200
        hover:scale-110
      "
    />
  );
}

export default function Navbar() {
  const router = useRouter();

  const pathname = usePathname();

  const reduxUser = useSelector((state: RootState) => state.auth.user);

  const { data } = useGetMeQuery(undefined);

  const user = data?.user || reduxUser;

  const { language } = useLanguage();

  const [mobileMenu, setMobileMenu] = useState(false);

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    dashboard: "",
    about: "",
    contact: "",
    login: "",
    subtitle: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        dashboard: await translateText("Dashboard", language),

        about: await translateText("About Us", language),

        contact: await translateText("Contact", language),

        login: await translateText("Login", language),

        subtitle: await translateText("Issue Reporting Platform", language),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    NAV LINKS
  */

  const navLinks = [
    {
      label: translatedTexts.dashboard || "Dashboard",

      href: "/dashboard",
    },

    {
      label: translatedTexts.about || "About Us",

      href: "/about",
    },

    {
      label: translatedTexts.contact || "Contact",

      href: "/contact",
    },
  ];

  return (
    <header
      className="
        sticky
        top-0
        z-50

        flex
        justify-between
        items-center

        px-4
        sm:px-6
        lg:px-10

        py-3

        border-b
        transition-colors

        bg-white
        dark:bg-[#111827]

        border-gray-200
        dark:border-gray-800
      "
    >
      {/* LOGO */}

      <Link href="/" className="flex items-center gap-2">
        <div
          className="
            w-8
            h-8
            bg-greenMain
            rounded-md
            flex
            items-center
            justify-center
          "
        >
          <span className="text-white font-bold">📍</span>
        </div>

        <div>
          <div className="font-bold text-lg text-textDark dark:text-white">
            Nagar Connect
          </div>

          <div
            className="
              hidden
              sm:block
              text-xs
              text-textMuted
              dark:text-gray-400
              -mt-1
            "
          >
            {translatedTexts.subtitle || "Issue Reporting Platform"}
          </div>
        </div>
      </Link>

      {/* DESKTOP NAV */}

      <nav className="hidden md:flex items-center gap-6 relative">
        {navLinks.map(({ label, href }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={`
                relative
                text-sm
                font-medium
                transition-colors
                duration-200
                group

                ${
                  isActive
                    ? "text-navyMid dark:text-blue-400"
                    : "text-gray-600 dark:text-gray-300 hover:text-navyMid dark:hover:text-blue-400"
                }
              `}
            >
              {label}

              <span
                className={`
                  absolute
                  -bottom-0.5
                  left-0
                  h-0.5
                  rounded-full
                  transition-all
                  duration-200

                  bg-navyMid
                  dark:bg-blue-400

                  ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                `}
              />
            </Link>
          );
        })}

        {user ? (
          <div className="flex items-center gap-4 ml-2">
            <NotificationDropdown redirectPath="/dashboard/notifications" />

            <div onClick={() => router.push("/dashboard/profile")}>
              <NavAvatar user={user} />
            </div>
          </div>
        ) : (
          <Link
            href="/auth/login"
            className="
              ml-2
              px-4
              py-1.5
              rounded-full
              border
              text-sm
              transition-all
              duration-200

              border-navyMid
              text-navyMid

              hover:bg-navyMid
              hover:text-white

              dark:border-blue-400
              dark:text-blue-400
              dark:hover:bg-blue-400
              dark:hover:text-white
            "
          >
            {translatedTexts.login || "Login"}
          </Link>
        )}
      </nav>

      {/* MOBILE BUTTON */}

      <button
        onClick={() => setMobileMenu(!mobileMenu)}
        className="
          md:hidden
          text-2xl
          text-textDark
          dark:text-white
        "
      >
        {mobileMenu ? <FaTimes /> : <FaBars />}
      </button>

      {/* MOBILE MENU */}

      {mobileMenu && (
        <div
          className="
            absolute
            top-full
            left-0
            w-full

            bg-white
            dark:bg-[#111827]

            border-b
            border-gray-200
            dark:border-gray-800

            shadow-lg

            md:hidden
          "
        >
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map(({ label, href }) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenu(false)}
                  className={`
                    text-sm
                    font-medium

                    ${
                      isActive
                        ? "text-navyMid dark:text-blue-400"
                        : "text-textDark dark:text-white"
                    }
                  `}
                >
                  {label}
                </Link>
              );
            })}

            {user ? (
              <div
                className="pt-2"
                onClick={() => {
                  router.push("/profile");

                  setMobileMenu(false);
                }}
              >
                <NavAvatar user={user} />
              </div>
            ) : (
              <Link
                href="/auth/login"
                onClick={() => setMobileMenu(false)}
                className="
                  w-fit
                  px-4
                  py-2
                  rounded-full

                  bg-navyMid
                  text-white
                  text-sm
                "
              >
                {translatedTexts.login || "Login"}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

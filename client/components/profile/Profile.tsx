"use client";

import { useSelector } from "react-redux";

import { useEffect, useState } from "react";

import { RootState } from "@/redux/store";

import { useGetMeQuery } from "@/redux/api/authApi";

import ProfileSidebar from "@/components/profile/ProfileSidebar";

import ProfileStats from "@/components/profile/ProfileStats";

import ProfileActivity from "@/components/profile/ProfileActivity";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function ProfilePage() {
  const reduxUser = useSelector((state: RootState) => state.auth.user);

  const { data } = useGetMeQuery(undefined);

  const user = data?.user || reduxUser;

  const { language } = useLanguage();

  const [translated, setTranslated] = useState({
    title: "User Profile",
  });

  useEffect(() => {
    async function loadTranslations() {
      const title = await translateText("User Profile", language);

      setTranslated({
        title,
      });
    }

    loadTranslations();
  }, [language]);

  if (!user) return null;

  return (
    <div
      className="
        w-full

        p-4
        sm:p-5
        lg:p-6

        text-textDark
        dark:text-white

        transition-colors
        duration-300
      "
    >
      {/* HEADER */}

      <div className="mb-6">
        <h1
          className="
            text-2xl
            sm:text-3xl
            lg:text-4xl

            font-bold

            break-words
          "
        >
          {translated.title}
        </h1>
      </div>

      {/* CONTENT */}

      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3

          gap-5
          lg:gap-6
        "
      >
        {/* LEFT */}

        <div className="xl:col-span-1 min-w-0">
          <ProfileSidebar user={user} />
        </div>

        {/* RIGHT */}

        <div
          className="
            xl:col-span-2

            flex
            flex-col

            gap-5
            lg:gap-6

            min-w-0
          "
        >
          <ProfileStats />

          <ProfileActivity />
        </div>
      </div>
    </div>
  );
}

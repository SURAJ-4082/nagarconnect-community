"use client";

import { useEffect, useMemo, useState } from "react";

import { useGetMyNotificationsQuery } from "@/redux/api/notificationApi";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function ProfileActivity() {
  const { data, isLoading } = useGetMyNotificationsQuery(undefined);

  // Memoized so this array only gets a new reference when `data` actually
  // changes. Without this, .slice() creates a brand-new array on every
  // render, which made the useEffect below re-fire infinitely
  // ("Maximum update depth exceeded").
  const notifications = useMemo(
    () => data?.notifications?.slice(0, 5) || [],
    [data],
  );

  const { language } = useLanguage();

  const [translatedNotifications, setTranslatedNotifications] = useState<any[]>(
    [],
  );

  const [t, setT] = useState<any>({
    recentActivity: "",
    loading: "",
    noActivity: "",
  });

  useEffect(() => {
    async function translateNotifications() {
      if (!notifications.length) {
        setTranslatedNotifications([]);
        return;
      }

      const translated = await Promise.all(
        notifications.map(async (n: any) => ({
          ...n,

          translatedTitle: await translateText(n.title, language),

          translatedMessage: await translateText(n.message, language),
        })),
      );

      setTranslatedNotifications(translated);
    }

    translateNotifications();
  }, [notifications, language]);

  return (
    <div
      className="
        bg-white
        dark:bg-[#1f2937]

        border
        border-gray-200
        dark:border-gray-700

        rounded-xl
        shadow-sm

        p-4
        sm:p-5
        lg:p-6

        transition-colors
        duration-300

        overflow-hidden
      "
    >
      {/* HEADER */}

      <div className="mb-5">
        <h2
          className="
            text-lg
            sm:text-xl

            font-semibold

            text-textDark
            dark:text-white

            break-words
          "
        >
          {t.recentActivity}
        </h2>
      </div>

      {/* LOADING */}

      {isLoading ? (
        <div
          className="
            py-8

            text-center
          "
        >
          <p
            className="
              text-sm
              sm:text-base

              text-textMuted
              dark:text-gray-300
            "
          >
            {t.loading}
          </p>
        </div>
      ) : notifications.length === 0 ? (
        /* EMPTY */

        <div
          className="
            py-8

            text-center
          "
        >
          <p
            className="
              text-sm
              sm:text-base

              text-textMuted
              dark:text-gray-300
            "
          >
            {t.noActivity}
          </p>
        </div>
      ) : (
        /* NOTIFICATIONS */

        <div className="space-y-4">
          {translatedNotifications.map((n: any, i: number) => (
            <div key={n._id}>
              <div
                className="
                  flex
                  items-start

                  gap-3
                  sm:gap-4
                "
              >
                {/* DOT */}

                <span
                  className={`
                    mt-2

                    w-2
                    h-2

                    rounded-full
                    flex-shrink-0

                    ${!n.isRead ? "bg-navyMid" : "bg-gray-300 dark:bg-gray-600"}
                  `}
                />

                {/* CONTENT */}

                <div className="flex-1 min-w-0">
                  <p
                    className="
                      text-sm
                      sm:text-base

                      font-medium

                      text-textDark
                      dark:text-white

                      break-words
                    "
                  >
                    {n.translatedTitle}
                  </p>

                  <p
                    className="
                      text-xs
                      sm:text-sm

                      mt-1

                      leading-relaxed

                      text-textMuted
                      dark:text-gray-300

                      break-words
                    "
                  >
                    {n.translatedMessage}
                  </p>

                  <p
                    className="
                      text-[11px]
                      sm:text-xs

                      mt-2

                      text-gray-400
                      dark:text-gray-500
                    "
                  >
                    {new Date(n.createdAt).toLocaleDateString(
                      language === "ne" ? "ne-NP" : "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      },
                    )}
                  </p>
                </div>
              </div>

              {i < notifications.length - 1 && (
                <div
                  className="
                    border-b
                    border-gray-100
                    dark:border-gray-700

                    mt-4
                  "
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";

import {
  useGetMyNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
} from "@/redux/api/notificationApi";

import { MdNotifications, MdDoneAll, MdCheckCircle } from "react-icons/md";

import { FaBell } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

interface Props {
  issueBasePath: string;
}

type Tab = "all" | "unread" | "read";

function groupByDate(notifications: any[], labels: any) {
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);

  yesterday.setDate(yesterday.getDate() - 1);

  const groups: Record<string, any[]> = {
    [labels.today]: [],
    [labels.yesterday]: [],
    [labels.earlier]: [],
  };

  notifications.forEach((n) => {
    const date = new Date(n.createdAt);

    date.setHours(0, 0, 0, 0);

    if (date.getTime() === today.getTime()) {
      groups[labels.today].push(n);
    } else if (date.getTime() === yesterday.getTime()) {
      groups[labels.yesterday].push(n);
    } else {
      groups[labels.earlier].push(n);
    }
  });

  return groups;
}

export default function NotificationPage({ issueBasePath }: Props) {
  const router = useRouter();

  const { language } = useLanguage();

  const [translations, setTranslations] = useState<any>({});

  const [translatedNotifications, setTranslatedNotifications] = useState<any[]>(
    [],
  );

  const [activeTab, setActiveTab] = useState<Tab>("all");

  const { data, isLoading } = useGetMyNotificationsQuery(undefined);

  const [markAsRead] = useMarkAsReadMutation();

  const [markAllAsRead] = useMarkAllAsReadMutation();

  const notifications = data?.notifications || [];

  /* ====================== */
  /* TRANSLATIONS */
  /* ====================== */

  useEffect(() => {
    async function loadTranslations() {
      const t = {
        notifications: await translateText("Notifications", language),

        unread: await translateText("Unread", language),

        read: await translateText("Read", language),

        all: await translateText("All", language),

        markAll: await translateText("Mark all as read", language),

        noNotifications: await translateText("No notifications", language),

        noUnread: await translateText(
          "You have no unread notifications",
          language,
        ),

        noRead: await translateText("No read notifications yet", language),

        noAny: await translateText("You have no notifications yet", language),

        today: await translateText("Today", language),

        yesterday: await translateText("Yesterday", language),

        earlier: await translateText("Earlier", language),

        caughtUp: await translateText("You are all caught up", language),

        unreadMessage: await translateText(
          "You have unread notifications",
          language,
        ),

        justNow: await translateText("just now", language),

        ago: await translateText("ago", language),
      };

      setTranslations(t);
    }

    loadTranslations();
  }, [language]);

  /* ====================== */
  /* TRANSLATE NOTIFICATIONS */
  /* ====================== */

  useEffect(() => {
    async function translateNotifications() {
      if (language === "en") {
        setTranslatedNotifications(notifications);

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

  const filtered = translatedNotifications.filter((n: any) => {
    if (activeTab === "unread") return !n.isRead;

    if (activeTab === "read") return n.isRead;

    return true;
  });

  const unreadCount = translatedNotifications.filter(
    (n: any) => !n.isRead,
  ).length;

  const grouped = groupByDate(filtered, translations);

  const handleClick = async (n: any) => {
    if (!n.isRead) {
      await markAsRead(n._id);
    }

    if (n.issue) {
      router.push(`${issueBasePath}/${n.issue}`);
    }
  };

  const handleMarkAllRead = async () => {
    await markAllAsRead(undefined);
  };

  if (isLoading)
    return (
      <div
        className="
          flex
          items-center
          justify-center

          h-64

          text-textMuted
          dark:text-gray-400
        "
      >
        Loading...
      </div>
    );

  return (
    <div className="space-y-6 w-full max-w-4xl">
      {/* HEADER */}

      <div
        className="
          flex
          flex-col
          sm:flex-row

          gap-4

          sm:items-center
          sm:justify-between
        "
      >
        <div>
          <h1
            className="
              text-2xl
              sm:text-3xl

              font-bold

              text-textDark
              dark:text-white
            "
          >
            {translations.notifications || "Notifications"}
          </h1>

          <p
            className="
              text-sm
              mt-1

              text-textMuted
              dark:text-gray-400
            "
          >
            {unreadCount > 0
              ? `${unreadCount} ${
                  translations.unreadMessage || "unread notifications"
                }`
              : translations.caughtUp || "You are all caught up"}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="
              flex
              items-center
              justify-center

              gap-2

              w-full
              sm:w-auto

              px-4
              py-2.5

              text-sm

              bg-navyDark
              hover:bg-navyMid

              text-white

              rounded-xl

              transition
            "
          >
            <MdDoneAll size={18} />

            {translations.markAll || "Mark all as read"}
          </button>
        )}
      </div>

      {/* TABS */}

      <div
        className="
          flex
          flex-wrap

          items-center
          gap-2

          p-1.5

          rounded-2xl

          bg-gray-100
          dark:bg-[#1f2937]

          w-fit
        "
      >
        {(["all", "unread", "read"] as Tab[]).map((tab) => {
          const count =
            tab === "all"
              ? notifications.length
              : tab === "unread"
                ? notifications.filter((n: any) => !n.isRead).length
                : notifications.filter((n: any) => n.isRead).length;

          const tabLabel =
            tab === "all"
              ? translations.all
              : tab === "unread"
                ? translations.unread
                : translations.read;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-4
                py-2

                rounded-xl

                text-sm
                font-medium

                transition

                ${
                  activeTab === tab
                    ? `
                      bg-white
                      dark:bg-[#111827]

                      text-textDark
                      dark:text-white

                      shadow-sm
                    `
                    : `
                      text-textMuted
                      dark:text-gray-400
                    `
                }
              `}
            >
              {tabLabel}

              {count > 0 && (
                <span
                  className="
                    ml-1.5

                    text-xs

                    px-1.5
                    py-0.5

                    rounded-full

                    bg-gray-200
                    dark:bg-[#374151]
                  "
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* EMPTY */}

      {filtered.length === 0 && (
        <div
          className="
            rounded-2xl
            border

            p-8
            sm:p-12

            flex
            flex-col
            items-center

            text-center

            gap-3

            bg-white
            dark:bg-[#111827]

            border-gray-200
            dark:border-gray-700
          "
        >
          <div
            className="
              w-14
              h-14

              rounded-full

              flex
              items-center
              justify-center

              bg-gray-100
              dark:bg-[#1f2937]
            "
          >
            <FaBell
              size={22}
              className="
                text-gray-300
                dark:text-gray-500
              "
            />
          </div>

          <p
            className="
              font-semibold

              text-textDark
              dark:text-white
            "
          >
            {translations.noNotifications || "No notifications"}
          </p>

          <p
            className="
              text-sm

              text-textMuted
              dark:text-gray-400
            "
          >
            {activeTab === "unread"
              ? translations.noUnread
              : activeTab === "read"
                ? translations.noRead
                : translations.noAny}
          </p>
        </div>
      )}

      {/* LIST */}

      {filtered.length > 0 && (
        <div className="space-y-6">
          {Object.entries(grouped).map(([group, items]) => {
            if (items.length === 0) return null;

            return (
              <div key={group} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span
                    className="
                        text-xs
                        font-semibold
                        uppercase

                        tracking-wider

                        text-textMuted
                        dark:text-gray-400
                      "
                  >
                    {group}
                  </span>

                  <div
                    className="
                        flex-1
                        h-px

                        bg-gray-200
                        dark:bg-gray-700
                      "
                  />
                </div>

                {items.map((n: any) => (
                  <NotificationCard
                    key={n._id}
                    notification={n}
                    onClick={() => handleClick(n)}
                    onMarkRead={() => markAsRead(n._id)}
                    translations={translations}
                  />
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ====================== */
/* CARD */
/* ====================== */

function NotificationCard({
  notification,
  onClick,
  onMarkRead,
  translations,
}: {
  notification: any;

  onClick: () => void;

  onMarkRead: () => void;

  translations: any;
}) {
  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();

    const mins = Math.floor(diff / 60000);

    const hours = Math.floor(mins / 60);

    const days = Math.floor(hours / 24);

    if (mins < 1) return translations.justNow || "just now";

    if (mins < 60) return `${mins}m ${translations.ago || "ago"}`;

    if (hours < 24) return `${hours}h ${translations.ago || "ago"}`;

    return `${days}d ${translations.ago || "ago"}`;
  };

  return (
    <div
      className={`
        relative

        rounded-2xl
        border

        transition
        cursor-pointer

        group

        ${
          !notification.isRead
            ? `
              border-navyMid/20

              bg-blue-50/30
              dark:bg-blue-500/10
            `
            : `
              bg-white
              dark:bg-[#111827]

              border-gray-200
              dark:border-gray-700
            `
        }
      `}
    >
      {!notification.isRead && (
        <div
          className="
            absolute
            left-4
            top-1/2

            -translate-y-1/2

            w-2
            h-2

            rounded-full

            bg-navyMid
          "
        />
      )}

      <div
        className={`
          flex
          items-start

          gap-3
          sm:gap-4

          p-4

          ${!notification.isRead ? "pl-8" : ""}
        `}
        onClick={onClick}
      >
        {/* ICON */}

        <div
          className="
            w-10
            h-10

            rounded-full

            flex
            items-center
            justify-center

            flex-shrink-0

            bg-gray-100
            dark:bg-[#1f2937]
          "
        >
          <MdNotifications
            size={18}
            className="
              text-navyMid
            "
          />
        </div>

        {/* CONTENT */}

        <div className="flex-1 min-w-0">
          <p
            className={`
              text-sm
              sm:text-base

              ${!notification.isRead ? "font-semibold" : "font-medium"}

              text-textDark
              dark:text-white
            `}
          >
            {notification.translatedTitle || notification.title}
          </p>

          <p
            className="
              text-sm

              mt-1

              line-clamp-2

              text-textMuted
              dark:text-gray-400
            "
          >
            {notification.translatedMessage || notification.message}
          </p>

          <p
            className="
              text-xs

              mt-2

              text-gray-400
              dark:text-gray-500
            "
          >
            {timeAgo(notification.createdAt)}
          </p>
        </div>

        {/* BUTTON */}

        {!notification.isRead && (
          <button
            onClick={(e) => {
              e.stopPropagation();

              onMarkRead();
            }}
            className="
              opacity-100
              sm:opacity-0

              sm:group-hover:opacity-100

              transition

              w-8
              h-8

              rounded-full

              hover:bg-green-50
              dark:hover:bg-green-500/10

              flex
              items-center
              justify-center

              flex-shrink-0
            "
          >
            <MdCheckCircle size={20} className="text-green-500" />
          </button>
        )}
      </div>
    </div>
  );
}

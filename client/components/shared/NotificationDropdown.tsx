"use client";

import { useRef, useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { FaBell } from "react-icons/fa";

import { MdDoneAll } from "react-icons/md";

import { socket } from "@/utils/socket";

import {
  useGetMyNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
} from "@/redux/api/notificationApi";

import { useGetMeQuery } from "@/redux/api/authApi";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function NotificationDropdown({
  redirectPath = "/dashboard/notifications",
}: {
  redirectPath?: string;
}) {
  const router = useRouter();

  const { language } = useLanguage();

  const [t, setT] = useState<any>({});

  const [open, setOpen] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  const { data, refetch } = useGetMyNotificationsQuery(undefined);

  const { data: userData } = useGetMeQuery(undefined);

  const [markAsRead] = useMarkAsReadMutation();

  const [markAllAsRead] = useMarkAllAsReadMutation();

  const [liveNotifications, setLiveNotifications] = useState<any[]>([]);

  const userId = userData?.user?._id;

  /* ====================== */
  /* LIVE TRANSLATION */
  /* ====================== */

  useEffect(() => {
    async function loadTranslations() {
      setT({
        notifications: await translateText("Notifications", language),

        new: await translateText("new", language),

        markAllRead: await translateText("Mark all read", language),

        noNotifications: await translateText("No notifications yet", language),

        viewAll: await translateText("View all notifications", language),
      });
    }

    loadTranslations();
  }, [language]);

  /* ====================== */
  /* REMOVE DUPLICATES */
  /* ====================== */

  const notifications = [
    ...liveNotifications,

    ...(data?.notifications || []).filter(
      (n: any) => !liveNotifications.find((l) => l._id === n._id),
    ),
  ];

  const unreadCount = notifications.filter((n: any) => !n.isRead).length;

  /* ====================== */
  /* SOCKET */
  /* ====================== */

  useEffect(() => {
    if (!userId) return;

    socket.emit("joinUser", userId);

    socket.on("newNotification", (newNotif) => {
      setLiveNotifications((prev) => [newNotif, ...prev]);

      const audio = new Audio("/notification.mp3");

      audio.play().catch(() => {});
    });

    return () => {
      socket.off("newNotification");
    };
  }, [userId]);

  /* ====================== */
  /* OUTSIDE CLICK */
  /* ====================== */

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ====================== */
  /* OPEN */
  /* ====================== */

  const handleOpen = () => {
    setOpen((p) => !p);

    if (!open) {
      refetch();
    }
  };

  /* ====================== */
  /* MARK ONE */
  /* ====================== */

  const handleMarkOne = async (id: string) => {
    await markAsRead(id);

    setLiveNotifications((prev) =>
      prev.map((n) =>
        n._id === id
          ? {
              ...n,
              isRead: true,
            }
          : n,
      ),
    );
  };

  /* ====================== */
  /* MARK ALL */
  /* ====================== */

  const handleMarkAll = async () => {
    await markAllAsRead(undefined);

    setLiveNotifications((prev) =>
      prev.map((n) => ({
        ...n,
        isRead: true,
      })),
    );
  };

  return (
    <div className="relative" ref={ref}>
      {/* BELL */}

      <button
        onClick={handleOpen}
        className="
          relative

          text-gray-500
          dark:text-gray-300

          hover:text-navyDark
          dark:hover:text-white

          transition
        "
      >
        <FaBell size={18} />

        {unreadCount > 0 && (
          <span
            className="
              absolute
              -top-1.5
              -right-1.5

              min-w-[16px]
              h-4

              px-1

              bg-red-500
              text-white

              text-[10px]
              font-bold

              rounded-full

              flex
              items-center
              justify-center
            "
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* DROPDOWN */}

      {open && (
        <div
          className="
            absolute

            right-0
            sm:right-0

            mt-3

            w-[92vw]
            sm:w-80

            max-w-sm

            bg-white
            dark:bg-[#111827]

            border
            border-gray-200
            dark:border-gray-700

            rounded-2xl

            shadow-2xl

            z-50
            overflow-hidden
          "
        >
          {/* HEADER */}

          <div
            className="
              flex
              items-center
              justify-between

              px-4
              py-3

              border-b
              border-gray-100
              dark:border-gray-700
            "
          >
            <span
              className="
                font-semibold
                text-sm

                text-textDark
                dark:text-white
              "
            >
              {t.notifications || "Notifications"}

              {unreadCount > 0 && (
                <span
                  className="
                    ml-2

                    text-xs

                    bg-red-100
                    dark:bg-red-500/20

                    text-red-600
                    dark:text-red-400

                    px-1.5
                    py-0.5

                    rounded-full
                  "
                >
                  {unreadCount} {t.new || "new"}
                </span>
              )}
            </span>

            {unreadCount > 0 && (
              <button
                onClick={handleMarkAll}
                className="
                  flex
                  items-center
                  gap-1

                  text-xs

                  text-navyMid
                  dark:text-blue-400

                  hover:text-navyDark
                  dark:hover:text-blue-300

                  transition
                "
              >
                <MdDoneAll size={14} />

                <span className="hidden sm:block">
                  {t.markAllRead || "Mark all read"}
                </span>
              </button>
            )}
          </div>

          {/* LIST */}

          <div
            className="
              max-h-[420px]
              overflow-y-auto

              divide-y
              divide-gray-50
              dark:divide-gray-700
            "
          >
            {notifications.length === 0 ? (
              <p
                className="
                  text-center

                  text-sm

                  text-textMuted
                  dark:text-gray-400

                  py-8
                "
              >
                {t.noNotifications || "No notifications yet"}
              </p>
            ) : (
              notifications.slice(0, 10).map((n: any) => (
                <div
                  key={n._id}
                  onClick={() => handleMarkOne(n._id)}
                  className={`
                      px-4
                      py-3

                      cursor-pointer

                      transition

                      hover:bg-gray-50
                      dark:hover:bg-[#1f2937]

                      ${!n.isRead ? "bg-blue-50/40 dark:bg-blue-500/10" : ""}
                    `}
                >
                  <div className="flex items-start gap-2">
                    {!n.isRead && (
                      <span
                        className="
                            w-2
                            h-2

                            rounded-full

                            bg-navyMid

                            mt-1.5

                            flex-shrink-0
                          "
                      />
                    )}

                    <div className={!n.isRead ? "" : "ml-4"}>
                      <p
                        className="
                            text-xs
                            sm:text-sm

                            font-medium
                            leading-snug

                            text-textDark
                            dark:text-white
                          "
                      >
                        {n.title}
                      </p>

                      <p
                        className="
                            text-xs

                            text-textMuted
                            dark:text-gray-400

                            mt-0.5

                            line-clamp-2
                          "
                      >
                        {n.message}
                      </p>

                      <p
                        className="
                            text-[11px]

                            text-gray-400
                            dark:text-gray-500

                            mt-1
                          "
                      >
                        {new Date(n.createdAt).toLocaleDateString("en-US", {
                          month: "short",

                          day: "numeric",

                          hour: "2-digit",

                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* FOOTER */}

          <div
            className="
              border-t
              border-gray-100
              dark:border-gray-700

              px-4
              py-3
            "
          >
            <button
              onClick={() => {
                setOpen(false);

                router.push(redirectPath);
              }}
              className="
                w-full

                text-sm

                text-navyMid
                dark:text-blue-400

                hover:text-navyDark
                dark:hover:text-blue-300

                transition

                text-center
              "
            >
              {t.viewAll || "View all notifications"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

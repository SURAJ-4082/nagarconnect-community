"use client";

import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import { FaTrash, FaSignOutAlt, FaUndo, FaDownload } from "react-icons/fa";

import { useRouter } from "next/navigation";

import {
  useDeleteMeMutation,
  useLogoutAllDevicesMutation,
  useResetPreferencesMutation,
} from "@/redux/api/authApi";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function DangerZone() {
  const router = useRouter();

  const { language } = useLanguage();

  const [t, setT] = useState<any>({});

  const [deleteMe] = useDeleteMeMutation();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [logoutAllDevices] = useLogoutAllDevicesMutation();

  const [resetPreferences] = useResetPreferencesMutation();

  useEffect(() => {
    async function load() {
      setT({
        title: await translateText("Danger Zone", language),

        subtitle: await translateText("Sensitive account actions", language),

        delete: await translateText("Delete Account", language),

        deleteDesc: await translateText(
          "Permanently delete your account and data.",
          language,
        ),

        logout: await translateText("Logout From All Devices", language),

        logoutDesc: await translateText(
          "Sign out from every logged in device.",
          language,
        ),

        reset: await translateText("Reset Preferences", language),

        resetDesc: await translateText(
          "Restore all settings to default.",
          language,
        ),

        export: await translateText("Export My Data", language),

        exportDesc: await translateText(
          "Download all your personal data.",
          language,
        ),
      });
    }

    load();
  }, [language]);

  /* DELETE ACCOUNT */

const handleDelete = async () => {
  try {
    await deleteMe(undefined).unwrap();

    toast.success("Account deleted");

    router.push("/");
  } catch {
    toast.error("Delete failed");
  }
};
  /* LOGOUT ALL */

  const handleLogoutAll = async () => {
    try {
      await logoutAllDevices(undefined).unwrap();

      toast.success("Logged out from all devices");

      router.push("/auth/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  /* RESET */

  const handleReset = async () => {
    try {
      await resetPreferences(undefined).unwrap();

      localStorage.removeItem("nagarconnect-language");

      localStorage.removeItem("nagarconnect-theme");

      toast.success("Preferences reset");

      window.location.reload();
    } catch {
      toast.error("Reset failed");
    }
  };

  const actions = [
    {
      title: t.delete,
      description: t.deleteDesc,
      icon: <FaTrash />,
      danger: true,
      action: handleDelete,
    },

    {
      title: t.logout,
      description: t.logoutDesc,
      icon: <FaSignOutAlt />,
      action: handleLogoutAll,
    },

    {
      title: t.reset,
      description: t.resetDesc,
      icon: <FaUndo />,
      action: handleReset,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2
          className="
            text-2xl
            font-bold
            text-red-500
          "
        >
          {t.title}
        </h2>

        <p
          className="
            text-sm
            mt-1
            text-textMuted
          "
        >
          {t.subtitle}
        </p>
      </div>

      <div className="space-y-4">
        {actions.map((item, index) => (
          <div
            key={index}
            className={`
                rounded-2xl
                border
                p-5

                flex
                flex-col
                sm:flex-row

                sm:items-center
                sm:justify-between

                gap-5

                ${
                  item.danger
                    ? `
                      border-red-300
                      bg-red-50
                      dark:bg-red-950/10
                    `
                    : `
                      border-gray-200
                      dark:border-gray-700

                      bg-white
                      dark:bg-[#1f2937]
                    `
                }
              `}
          >
            <div className="flex items-start gap-4">
              <div
                className="
                    w-12
                    h-12

                    rounded-xl

                    flex
                    items-center
                    justify-center

                    bg-gray-100
                    dark:bg-[#111827]

                    text-lg
                  "
              >
                {item.icon}
              </div>

              <div>
                <h3
                  className="
                      text-lg
                      font-semibold

                      text-textDark
                      dark:text-white
                    "
                >
                  {item.title}
                </h3>

                <p
                  className="
                      text-sm
                      mt-1

                      text-textMuted
                      dark:text-gray-400
                    "
                >
                  {item.description}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                if (item.danger) {
                  setShowDeleteModal(true);
                } else {
                  item.action();
                }
              }}
              className={`
                  w-full
                  sm:w-auto

                  px-5
                  py-2.5

                  rounded-xl

                  text-sm
                  font-medium

                  transition

                  ${
                    item.danger
                      ? `
                        bg-red-600
                        hover:bg-red-700
                        text-white
                      `
                      : `
                        bg-navyMid
                        hover:bg-navyDark
                        text-white
                      `
                  }
                `}
            >
              {item.title}
            </button>
          </div>
        ))}
      </div>
      {showDeleteModal && (
        <div
          className="
      fixed
      inset-0
      z-[9999]

      bg-black/50

      flex
      items-center
      justify-center

      p-4
    "
        >
          <div
            className="
        w-full
        max-w-md

        rounded-2xl

        bg-white
        dark:bg-[#1f2937]

        p-6

        shadow-2xl
      "
          >
            <h3
              className="
          text-xl
          font-bold
          text-red-500
        "
            >
              {language === "ne"
                ? "खाता मेटाउन निश्चित हुनुहुन्छ?"
                : "Delete Account?"}
            </h3>

            <p
              className="
          mt-3
          text-sm
          leading-7

          text-textMuted
          dark:text-gray-300
        "
            >
              {language === "ne"
                ? "यो कार्य स्थायी हुनेछ। तपाईंको सबै डाटा हटाइनेछ।"
                : "This action is permanent. All your data will be removed."}
            </p>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="
            flex-1
            py-2.5

            rounded-xl

            border
            border-gray-300

            dark:border-gray-600

            text-textDark
            dark:text-white
          "
              >
                {language === "ne" ? "रद्द गर्नुहोस्" : "Cancel"}
              </button>

              <button
                onClick={async () => {
                  await handleDelete();

                  setShowDeleteModal(false);
                }}
                className="
            flex-1
            py-2.5

            rounded-xl

            bg-red-600
            hover:bg-red-700

            text-white
          "
              >
                {language === "ne" ? "मेटाउनुहोस्" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

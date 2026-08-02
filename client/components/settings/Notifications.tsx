"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  useGetMeQuery,
  useUpdateNotificationSettingsMutation,
} from "@/redux/api/authApi";

import { useLanguage } from "@/context/LanguageContext";
import { translateText } from "@/utils/translateText";

const notificationOptions = [
  {
    key: "issueUpdates",
    title: "Issue Updates",
    description: "Receive updates when your reported issues change status",
  },

  {
    key: "issueResolved",
    title: "Issue Resolved",
    description: "Receive notification when your issue gets resolved",
  },
];

export default function Notifications() {
  const { data } = useGetMeQuery(undefined);

  const { language } = useLanguage();

  const [updateNotificationSettings, { isLoading }] =
    useUpdateNotificationSettingsMutation();

  const [settings, setSettings] = useState({
    issueUpdates: true,
    comments: true,
    issueResolved: true,
    announcements: true,
  });

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    title: "",
    subtitle: "",
    saveBtn: "",
    saving: "",
    issueUpdates: "",
    issueUpdatesDesc: "",
    issueResolved: "",
    issueResolvedDesc: "",
  });

  useEffect(() => {
    if (data?.user?.notificationPreferences) {
      setSettings(data.user.notificationPreferences);
    }
  }, [data]);

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        title: await translateText("Notification Preferences", language),

        subtitle: await translateText(
          "Choose which notifications you want to receive",
          language,
        ),

        saveBtn: await translateText("Save Preferences", language),

        saving: await translateText("Saving...", language),

        issueUpdates: await translateText("Issue Updates", language),

        issueUpdatesDesc: await translateText(
          "Receive updates when your reported issues change status",
          language,
        ),

        issueResolved: await translateText("Issue Resolved", language),

        issueResolvedDesc: await translateText(
          "Receive notification when your issue gets resolved",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    TOGGLE
  */

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  /*
    SAVE
  */

  const handleSave = async () => {
    try {
      const res: any = await updateNotificationSettings(settings);

      if (res.data.success) {
        toast.success(
          await translateText("Notification settings updated", language),
        );
      }
    } catch (error: any) {
      toast.error(
        await translateText(
          error?.data?.message || "Something went wrong",
          language,
        ),
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div>
        <h2 className="text-xl font-semibold text-textDark dark:text-white">
          {translatedTexts.title}
        </h2>

        <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
          {translatedTexts.subtitle}
        </p>
      </div>

      {/* OPTIONS */}

      <div className="space-y-4">
        {notificationOptions.map((item) => {
          const active = settings[item.key as keyof typeof settings];

          return (
            <div
              key={item.key}
              className={`
                flex
                items-center
                justify-between
                gap-4
                rounded-2xl
                border
                p-5
                transition-all
                duration-200

                ${
                  active
                    ? `
                      border-navyMid
                      bg-blue-50
                      dark:bg-[#26354d]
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
              {/* TEXT */}

              <div>
                <h3 className="font-semibold text-textDark dark:text-white">
                  {item.key === "issueUpdates"
                    ? translatedTexts.issueUpdates
                    : translatedTexts.issueResolved}
                </h3>

                <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
                  {item.key === "issueUpdates"
                    ? translatedTexts.issueUpdatesDesc
                    : translatedTexts.issueResolvedDesc}
                </p>
              </div>

              {/* TOGGLE */}

              <button
                onClick={() => handleToggle(item.key as keyof typeof settings)}
                className={`
                  relative
                  w-14
                  h-8
                  rounded-full
                  transition-all
                  duration-300

                  ${active ? "bg-navyMid" : "bg-gray-300 dark:bg-gray-600"}
                `}
              >
                <div
                  className={`
                    absolute
                    top-1
                    w-6
                    h-6
                    rounded-full
                    bg-white
                    transition-all
                    duration-300

                    ${active ? "left-7" : "left-1"}
                  `}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* SAVE BUTTON */}

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isLoading}
          className="
            px-6
            py-3
            rounded-xl
            text-sm
            font-medium
            text-white
            bg-navyMid
            hover:bg-navyDark
            transition
            disabled:opacity-50
          "
        >
          {isLoading ? translatedTexts.saving : translatedTexts.saveBtn}
        </button>
      </div>
    </div>
  );
}

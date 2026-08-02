"use client";

import { useEffect, useMemo, useState } from "react";

import Notifications from "./Notifications";
import Appearance from "./Appearance";
import Language from "./Language";
import DangerZone from "./DangerZone";

import { useLanguage } from "@/context/LanguageContext";
import { translateText } from "@/utils/translateText";

export default function Settings() {
  const { language } = useLanguage();

  const [activeTab, setActiveTab] = useState("notifications");

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    settings: "",
    subtitle: "",
    notifications: "",
    appearance: "",
    languageText: "",
    dangerZone: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        settings: await translateText("Settings", language),

        subtitle: await translateText(
          "Manage your application preferences",
          language,
        ),

        notifications: await translateText("Notifications", language),

        appearance: await translateText("Appearance", language),

        languageText: await translateText("Language", language),

        dangerZone: await translateText("Danger Zone", language),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    TABS
  */

  const tabs = useMemo(
    () => [
      {
        key: "notifications",
        label: translatedTexts.notifications || "Notifications",
      },

      {
        key: "appearance",
        label: translatedTexts.appearance || "Appearance",
      },

      {
        key: "language",
        label: translatedTexts.languageText || "Language",
      },

      {
        key: "dangerZone",
        label: translatedTexts.dangerZone || "Danger Zone",
      },
    ],
    [translatedTexts],
  );

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div>
        <h1 className="text-3xl font-bold text-textDark dark:text-white">
          {translatedTexts.settings || "Settings"}
        </h1>

        <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
          {translatedTexts.subtitle || "Manage your application preferences"}
        </p>
      </div>

      {/* CONTAINER */}

      <div
        className="
          rounded-2xl
          overflow-hidden
          border
          shadow-sm
          bg-white
          dark:bg-[#1f2937]
          border-gray-200
          dark:border-gray-700
          transition-colors
          duration-300
        "
      >
        {/* TABS */}

        <div
          className="
            flex
            flex-wrap
            border-b
            border-gray-200
            dark:border-gray-700
          "
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`
                  px-6
                  py-4
                  text-sm
                  font-medium
                  transition-all
                  duration-200
                  border-b-2

                  ${
                    active
                      ? `
                        border-navyMid
                        text-navyMid
                        dark:text-blue-300
                        bg-blue-50
                        dark:bg-[#26354d]
                      `
                      : `
                        border-transparent
                        text-textMuted
                        dark:text-gray-300
                        hover:text-textDark
                        dark:hover:text-white
                      `
                  }
                `}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* CONTENT */}

        <div className="p-6">
          {activeTab === "notifications" && <Notifications />}

          {activeTab === "appearance" && <Appearance />}

          {activeTab === "language" && <Language />}

          {activeTab === "dangerZone" && <DangerZone />}
        </div>
      </div>
    </div>
  );
}

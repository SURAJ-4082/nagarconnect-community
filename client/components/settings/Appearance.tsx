"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useLanguage } from "@/context/LanguageContext";
import { translateText } from "@/utils/translateText";

type ThemeMode = "light" | "dark" | "system";

const themes = [
  {
    value: "light",
    title: "Light Mode",
    description: "Clean and bright appearance",
  },

  {
    value: "dark",
    title: "Dark Mode",
    description: "Reduced eye strain in low light",
  },

  {
    value: "system",
    title: "System Preference",
    description: "Automatically follow device theme",
  },
];

export default function Appearance() {
  const { language } = useLanguage();

  const [theme, setTheme] = useState<ThemeMode>("system");

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    title: "",
    subtitle: "",
    updated: "",
    lightMode: "",
    lightModeDesc: "",
    darkMode: "",
    darkModeDesc: "",
    system: "",
    systemDesc: "",
  });

  /*
    LOAD SAVED THEME
  */

  useEffect(() => {
    const savedTheme = localStorage.getItem(
      "nagarconnect-theme",
    ) as ThemeMode | null;

    if (savedTheme) {
      setTheme(savedTheme);

      applyTheme(savedTheme);
    } else {
      applyTheme("system");
    }
  }, []);

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        title: await translateText("Appearance", language),

        subtitle: await translateText(
          "Customize how NagarConnect looks on your device",
          language,
        ),

        updated: await translateText("Appearance updated", language),

        lightMode: await translateText("Light Mode", language),

        lightModeDesc: await translateText(
          "Clean and bright appearance",
          language,
        ),

        darkMode: await translateText("Dark Mode", language),

        darkModeDesc: await translateText(
          "Reduced eye strain in low light",
          language,
        ),

        system: await translateText("System Preference", language),

        systemDesc: await translateText(
          "Automatically follow device theme",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    APPLY THEME
  */

  const applyTheme = (selectedTheme: ThemeMode) => {
    const root = document.documentElement;

    root.classList.remove("light", "dark");

    if (selectedTheme === "system") {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;

      root.classList.add(prefersDark ? "dark" : "light");
    } else {
      root.classList.add(selectedTheme);
    }
  };

  /*
    CHANGE THEME
  */

  const handleThemeChange = (selectedTheme: ThemeMode) => {
    setTheme(selectedTheme);

    localStorage.setItem("nagarconnect-theme", selectedTheme);

    applyTheme(selectedTheme);

    toast.success(translatedTexts.updated || "Appearance updated");
  };

  /*
    TRANSLATED OPTIONS
  */

  const translatedThemes = [
    {
      value: "light",
      title: translatedTexts.lightMode,
      description: translatedTexts.lightModeDesc,
    },

    {
      value: "dark",
      title: translatedTexts.darkMode,
      description: translatedTexts.darkModeDesc,
    },

    {
      value: "system",
      title: translatedTexts.system,
      description: translatedTexts.systemDesc,
    },
  ];

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div>
        <h2 className="text-xl font-semibold text-textDark dark:text-white">
          {translatedTexts.title || "Appearance"}
        </h2>

        <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
          {translatedTexts.subtitle ||
            "Customize how NagarConnect looks on your device"}
        </p>
      </div>

      {/* OPTIONS */}

      <div className="space-y-4">
        {translatedThemes.map((item) => {
          const active = theme === item.value;

          return (
            <button
              key={item.value}
              onClick={() => handleThemeChange(item.value as ThemeMode)}
              className={`
                w-full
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
              <div className="flex items-center justify-between gap-4">
                {/* TEXT */}

                <div className="text-left">
                  <h3 className="font-medium text-textDark dark:text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
                    {item.description}
                  </p>
                </div>

                {/* TOGGLE */}

                <div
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
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

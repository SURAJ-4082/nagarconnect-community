"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useLanguage } from "@/context/LanguageContext";
import { translateText } from "@/utils/translateText";

const languages = [
  {
    code: "en",
    title: "English",
    native: "English",
    description: "Use the application in English",
  },

  {
    code: "ne",
    title: "Nepali",
    native: "नेपाली",
    description: "नेपाली भाषामा एप प्रयोग गर्नुहोस्",
  },
];

export default function Language() {
  const { language, changeLanguage } = useLanguage();

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    title: "",
    subtitle: "",
    updated: "",
    currentLanguage: "",
    english: "",
    nepali: "",
    englishDesc: "",
    nepaliDesc: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        title: await translateText("Language Settings", language),

        subtitle: await translateText(
          "Choose your preferred application language",
          language,
        ),

        updated: await translateText("Language updated", language),

        currentLanguage: await translateText("Current language", language),

        english: await translateText("English", language),

        nepali: await translateText("Nepali", language),

        englishDesc: await translateText(
          "Use the application in English",
          language,
        ),

        nepaliDesc: await translateText(
          "Use the application in Nepali",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    CHANGE LANGUAGE
  */

  const handleChange = async (lang: "en" | "ne") => {
    changeLanguage(lang);

    toast.success(await translateText("Language updated", lang));
  };

  /*
    TRANSLATED OPTIONS
  */

  const translatedLanguages = [
    {
      code: "en",
      title: translatedTexts.english,
      native: "English",
      description: translatedTexts.englishDesc,
    },

    {
      code: "ne",
      title: translatedTexts.nepali,
      native: "नेपाली",
      description: translatedTexts.nepaliDesc,
    },
  ];

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div>
        <h2 className="text-xl font-semibold text-textDark dark:text-white">
          {translatedTexts.title || "Language Settings"}
        </h2>

        <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
          {translatedTexts.subtitle ||
            "Choose your preferred application language"}
        </p>
      </div>

      {/* OPTIONS */}

      <div className="space-y-4">
        {translatedLanguages.map((item) => {
          const active = language === item.code;

          return (
            <button
              key={item.code}
              onClick={() => handleChange(item.code as "en" | "ne")}
              className={`
                w-full
                rounded-2xl
                border
                p-5
                transition-all
                duration-200
                flex
                items-center
                justify-between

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

              <div className="text-left">
                <h3 className="text-lg font-semibold text-textDark dark:text-white">
                  {item.title}
                </h3>

                <p className="text-sm text-textMuted dark:text-gray-300">
                  {item.native}
                </p>

                <p className="text-sm text-textMuted dark:text-gray-400 mt-1">
                  {item.description}
                </p>
              </div>

              {/* TOGGLE */}

              <div
                className={`
                  relative
                  w-16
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

                    ${active ? "left-9" : "left-1"}
                  `}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* CURRENT */}

      <div
        className="
          rounded-xl
          border
          border-gray-200
          dark:border-gray-700
          bg-white
          dark:bg-[#1f2937]
          p-4
        "
      >
        <p className="text-textDark dark:text-white">
          {translatedTexts.currentLanguage || "Current language"}:{" "}
          <span className="font-semibold">
            {language === "en"
              ? translatedTexts.english || "English"
              : translatedTexts.nepali || "Nepali"}
          </span>
        </p>
      </div>
    </div>
  );
}

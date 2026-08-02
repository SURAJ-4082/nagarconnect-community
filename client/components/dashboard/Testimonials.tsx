"use client";

import { useEffect, useState } from "react";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function Testimonials() {
  const { language } = useLanguage();

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    heading: "",
    subtitle: "",

    role1: "",
    role2: "",

    text1: "",
    text2: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        heading: await translateText("What Our Community Says", language),

        subtitle: await translateText(
          "Real feedback from active users of our platform",
          language,
        ),

        role1: await translateText("Community Leader", language),

        role2: await translateText("Resident", language),

        text1: await translateText(
          "NagarConnect has transformed how we handle community issues. Response time improved significantly.",
          language,
        ),

        text2: await translateText(
          "Very easy to report issues and track updates. It makes communication with authorities smooth.",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  const data = [
    {
      name: "Aarav Sharma",

      role: translatedTexts.role1 || "Community Leader",

      text:
        translatedTexts.text1 ||
        "NagarConnect has transformed how we handle community issues. Response time improved significantly.",
    },

    {
      name: "Priya Singh",

      role: translatedTexts.role2 || "Resident",

      text:
        translatedTexts.text2 ||
        "Very easy to report issues and track updates. It makes communication with authorities smooth.",
    },
  ];

  return (
    <section
      className="
        px-5
        sm:px-8
        lg:px-10

        py-[60px]

        text-center

        bg-gray-50
        dark:bg-[#111827]

        transition-colors
      "
    >
      {/* HEADING */}

      <h2
        className="
          text-3xl
          sm:text-4xl
          font-bold

          text-textDark
          dark:text-white
        "
      >
        {translatedTexts.heading || "What Our Community Says"}
      </h2>

      <p
        className="
          mt-3
          mb-12

          text-textMuted
          dark:text-gray-300
        "
      >
        {translatedTexts.subtitle ||
          "Real feedback from active users of our platform"}
      </p>

      {/* CARDS */}

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {data.map((item, i) => (
          <div
            key={i}
            className="
              text-left
              rounded-2xl
              p-7

              bg-white
              dark:bg-[#1f2937]

              border
              border-gray-200
              dark:border-gray-700

              shadow-sm
              hover:shadow-lg

              transition-all
              duration-300
            "
          >
            <p
              className="
                italic
                leading-8

                text-textMuted
                dark:text-gray-300
              "
            >
              “{item.text}”
            </p>

            <div className="mt-6">
              <strong className="text-lg text-textDark dark:text-white">
                {item.name}
              </strong>

              <p className="text-sm text-textMuted dark:text-gray-400 mt-1">
                {item.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

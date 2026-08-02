"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function Hero() {
  const { language } = useLanguage();

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    title1: "",
    title2: "",
    title3: "",
    description: "",
    getStarted: "",
    learnMore: "",
    issueTitle: "",
    issueLocation: "",
    high: "",
    progress: "",
    resolved: "",
    users: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        title1: await translateText("Building Stronger", language),

        title2: await translateText("Communities", language),

        title3: await translateText("Together", language),

        description: await translateText(
          "Report Community issues, track progress, and collaborate with neighbours to create positive change in NagarConnect. Your voice matters, and together we can build a better community.",
          language,
        ),

        getStarted: await translateText("Get Start Free", language),

        learnMore: await translateText("Learn More", language),

        issueTitle: await translateText("Street Light Broken", language),

        issueLocation: await translateText("Main Road, Kathmandu", language),

        high: await translateText("HIGH", language),

        progress: await translateText("IN PROGRESS", language),

        resolved: await translateText("Resolved", language),

        users: await translateText("Users", language),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  return (
    <section
      className="
        flex
        flex-col
        lg:flex-row

        items-center
        justify-between

        gap-10

        px-5
        sm:px-8
        lg:px-10

        py-[60px]

        transition-colors

        bg-blueLight
        dark:bg-[#0f172a]
      "
    >
      {/* LEFT */}

      <div className="flex-1 w-full">
        <h1
          className="
            text-4xl
            sm:text-5xl
            font-bold
            leading-tight

            text-textDark
            dark:text-white
          "
        >
          {translatedTexts.title1 || "Building Stronger"}
          <br />
          <span className="text-navyMid dark:text-blue-400">
            {translatedTexts.title2 || "Communities"}
          </span>{" "}
          {translatedTexts.title3 || "Together"}
        </h1>

        <p
          className="
            mt-5
            max-w-[600px]

            text-base
            leading-7

            text-textMuted
            dark:text-gray-300
          "
        >
          {translatedTexts.description ||
            "Report Community issues, track progress, and collaborate with neighbours to create positive change in NagarConnect. Your voice matters, and together we can build a better community."}
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/auth/register"
            className="
              bg-navyMid
              text-white

              px-6
              py-3

              rounded-xl

              hover:bg-navyDark

              transition
              inline-block
            "
          >
            {translatedTexts.getStarted || "Get Start Free"} →
          </Link>

          <Link
            href="/about"
            className="
              border
              border-navyMid
              dark:border-blue-400

              text-navyMid
              dark:text-blue-400

              px-6
              py-3

              rounded-xl

              hover:bg-navyMid
              hover:text-white

              dark:hover:bg-blue-400
              dark:hover:text-white

              transition
              inline-block
            "
          >
            {translatedTexts.learnMore || "Learn More"}
          </Link>
        </div>
      </div>

      {/* RIGHT CARD */}

      <div
        className="
          w-full
          lg:max-w-[520px]

          p-6
          rounded-2xl

          bg-white
          dark:bg-[#1f2937]

          border
          border-gray-200
          dark:border-gray-700

          shadow-sm
          transition-colors
        "
      >
        {/* ISSUE CARD */}

        <div
          className="
            rounded-xl
            p-5

            bg-blue-50
            dark:bg-[#111827]

            border
            border-blue-100
            dark:border-gray-700
          "
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-textDark dark:text-white">
                ⚠ {translatedTexts.issueTitle || "Street Light Broken"}
              </h3>

              <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
                {translatedTexts.issueLocation || "Main Road, Kathmandu"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span
                className="
                  bg-amber
                  text-black
                  dark:text-white

                  px-2.5
                  py-1

                  rounded-md
                  text-xs
                  font-medium
                "
              >
                {translatedTexts.high || "HIGH"}
              </span>

              <span
                className="
                  bg-blue-500
                  text-white

                  px-2.5
                  py-1

                  rounded-md
                  text-xs
                  font-medium
                "
              >
                {translatedTexts.progress || "IN PROGRESS"}
              </span>
            </div>
          </div>
        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          {[
            {
              value: "100+",
              label: translatedTexts.resolved || "Resolved",
            },

            {
              value: "95",
              label: translatedTexts.progress || "In Progress",
            },

            {
              value: "2.5K",
              label: translatedTexts.users || "Users",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="
                rounded-xl
                p-4
                text-center

                bg-gray-50
                dark:bg-[#111827]

                border
                border-gray-200
                dark:border-gray-700
              "
            >
              <div className="text-xl font-bold text-textDark dark:text-white">
                {item.value}
              </div>

              <div className="text-sm text-textMuted dark:text-gray-300 mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

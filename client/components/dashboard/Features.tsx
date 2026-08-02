"use client";

import { useEffect, useState } from "react";

import { FaFileAlt, FaUsers, FaChartLine, FaCog } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function Features() {
  const { language } = useLanguage();

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    heading: "",
    subtitle: "",

    reportIssues: "",
    reportIssuesDesc: "",

    community: "",
    communityDesc: "",

    progress: "",
    progressDesc: "",

    admin: "",
    adminDesc: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        heading: await translateText(
          "Everything You Need for Community Management",
          language,
        ),

        subtitle: await translateText(
          "Our platform provides comprehensive tools for reporting, tracking, and resolving community issues efficiently.",
          language,
        ),

        reportIssues: await translateText("Report Issues", language),

        reportIssuesDesc: await translateText(
          "Easily report community issues with photos, location, and details.",
          language,
        ),

        community: await translateText("Community Engagement", language),

        communityDesc: await translateText(
          "Connect with neighbors, vote on issues, and collaborate.",
          language,
        ),

        progress: await translateText("Track Progress", language),

        progressDesc: await translateText(
          "Monitor the status of reported issues from start to resolution.",
          language,
        ),

        admin: await translateText("Admin Management", language),

        adminDesc: await translateText(
          "Comprehensive admin tools for managing issues and users.",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  const features = [
    {
      title: translatedTexts.reportIssues || "Report Issues",

      desc:
        translatedTexts.reportIssuesDesc ||
        "Easily report community issues with photos, location, and details.",

      icon: <FaFileAlt />,
    },

    {
      title: translatedTexts.community || "Community Engagement",

      desc:
        translatedTexts.communityDesc ||
        "Connect with neighbors, vote on issues, and collaborate.",

      icon: <FaUsers />,
    },

    {
      title: translatedTexts.progress || "Track Progress",

      desc:
        translatedTexts.progressDesc ||
        "Monitor the status of reported issues from start to resolution.",

      icon: <FaChartLine />,
    },

    {
      title: translatedTexts.admin || "Admin Management",

      desc:
        translatedTexts.adminDesc ||
        "Comprehensive admin tools for managing issues and users.",

      icon: <FaCog />,
    },
  ];

  return (
    <section
      className="
        px-5
        sm:px-8
        lg:px-10

        py-[60px]

        bg-white
        dark:bg-[#0f172a]

        transition-colors
      "
    >
      {/* HEADING */}

      <div className="text-center mb-12">
        <h2
          className="
            text-3xl
            sm:text-4xl
            font-bold

            text-textDark
            dark:text-white
          "
        >
          {translatedTexts.heading ||
            "Everything You Need for Community Management"}
        </h2>

        <p
          className="
            mt-3
            max-w-2xl
            mx-auto
            text-base
            leading-7

            text-textMuted
            dark:text-gray-300
          "
        >
          {translatedTexts.subtitle ||
            "Our platform provides comprehensive tools for reporting, tracking, and resolving community issues efficiently."}
        </p>
      </div>

      {/* CARDS */}

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((item, index) => {
          const primary = index % 2 === 0;

          return (
            <div
              key={index}
              className={`
                rounded-2xl
                p-6
                border
                transition-all
                duration-300

                hover:-translate-y-1
                hover:shadow-lg

                ${
                  primary
                    ? `
                      bg-navyMid
                      dark:bg-[#1e293b]
                      border-navyMid
                      dark:border-gray-700
                      text-white
                    `
                    : `
                      bg-white
                      dark:bg-[#1f2937]

                      border-gray-200
                      dark:border-gray-700

                      text-textDark
                      dark:text-white
                    `
                }
              `}
            >
              {/* ICON */}

              <div
                className="
                  w-14
                  h-14
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  mb-5

                  bg-greenMain/15
                  text-greenMain

                  text-2xl
                "
              >
                {item.icon}
              </div>

              {/* TITLE */}

              <h3 className="text-lg font-semibold mb-3">{item.title}</h3>

              {/* DESCRIPTION */}

              <p
                className={`text-sm leading-7 ${
                  primary
                    ? "text-blue-100 dark:text-gray-300"
                    : "text-textMuted dark:text-gray-300"
                }`}
              >
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

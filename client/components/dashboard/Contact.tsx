"use client";

import { useEffect, useState } from "react";

import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function Contact() {
  const { language } = useLanguage();

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    heading: "",
    subtitle: "",

    contactInfo: "",
    officeHours: "",

    monday: "",
    saturday: "",
    sunday: "",

    quickResponse: "",
    quickResponseDesc: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        heading: await translateText("Get in Touch", language),

        subtitle: await translateText(
          "Have questions? We’d love to hear from you.",
          language,
        ),

        contactInfo: await translateText("Contact Information", language),

        officeHours: await translateText("Office Hours", language),

        monday: await translateText(
          "Monday - Friday: 9:00 AM - 6:00 PM",
          language,
        ),

        saturday: await translateText("Saturday: 10:00 AM - 4:00 PM", language),

        sunday: await translateText("Sunday: Closed", language),

        quickResponse: await translateText("Quick Response", language),

        quickResponseDesc: await translateText(
          "We typically respond within 24 hours. For urgent issues, please use our platform directly.",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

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

      <div className="text-center mb-14">
        <h2
          className="
            text-3xl
            sm:text-4xl
            font-bold

            text-textDark
            dark:text-white
          "
        >
          {translatedTexts.heading || "Get in Touch"}
        </h2>

        <p
          className="
            mt-3

            text-textMuted
            dark:text-gray-300
          "
        >
          {translatedTexts.subtitle ||
            "Have questions? We’d love to hear from you."}
        </p>
      </div>

      {/* CONTENT */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* CONTACT INFO */}

        <div
          className="
            rounded-2xl
            p-7

            bg-gray-50
            dark:bg-[#1f2937]

            border
            border-gray-200
            dark:border-gray-700
          "
        >
          <h4 className="text-xl font-semibold text-textDark dark:text-white mb-6">
            {translatedTexts.contactInfo || "Contact Information"}
          </h4>

          <div className="space-y-4 text-textMuted dark:text-gray-300">
            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-greenMain" />
              Kathmandu, Nepal
            </p>

            <p className="flex items-center gap-3">
              <FaPhone className="text-greenMain" />
              +977 9852347895
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope className="text-greenMain" />
              info@nagarconnect.com
            </p>
          </div>
        </div>

        {/* OFFICE HOURS */}

        <div
          className="
            rounded-2xl
            p-7

            bg-gray-50
            dark:bg-[#1f2937]

            border
            border-gray-200
            dark:border-gray-700
          "
        >
          <h4 className="text-xl font-semibold text-textDark dark:text-white mb-6">
            {translatedTexts.officeHours || "Office Hours"}
          </h4>

          <div className="space-y-3 text-textMuted dark:text-gray-300">
            <p>
              {translatedTexts.monday || "Monday - Friday: 9:00 AM - 6:00 PM"}
            </p>

            <p>{translatedTexts.saturday || "Saturday: 10:00 AM - 4:00 PM"}</p>

            <p>{translatedTexts.sunday || "Sunday: Closed"}</p>
          </div>
        </div>
      </div>

      {/* QUICK RESPONSE */}

      <div
        className="
          mt-10
          rounded-2xl
          p-6

          bg-navyMid
          dark:bg-[#1e293b]

          text-white
        "
      >
        <h4 className="text-lg font-semibold">
          {translatedTexts.quickResponse || "Quick Response"}
        </h4>

        <p className="mt-2 text-gray-100 dark:text-gray-300 leading-7">
          {translatedTexts.quickResponseDesc ||
            "We typically respond within 24 hours. For urgent issues, please use our platform directly."}
        </p>
      </div>
    </section>
  );
}

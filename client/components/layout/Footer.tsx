"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function Footer() {
  const { language } = useLanguage();

  const [translatedTexts, setTranslatedTexts] = useState<any>({
    platform: "",
    company: "",

    about: "",
    plans: "",
    contact: "",
    terms: "",

    contactInfo: "",

    copyright: "",
  });

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        platform: await translateText("Issue Reporting Platform", language),

        company: await translateText("Company", language),

        about: await translateText("About Us", language),

        plans: await translateText("Plans", language),

        contact: await translateText("Contact", language),

        terms: await translateText("Terms & Conditions", language),

        contactInfo: await translateText("Contact Information", language),

        copyright: await translateText(
          "© 2026 NagarConnect. All rights reserved.",
          language,
        ),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  return (
    <footer
      className="
        px-5
        sm:px-8
        lg:px-10

        py-10

        border-t
        transition-colors

        bg-white
        dark:bg-[#111827]

        border-gray-200
        dark:border-gray-800
      "
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* LOGO */}

        <div>
          <h3 className="text-lg font-semibold text-textDark dark:text-white">
            Nagar Connect
          </h3>

          <p className="text-sm text-textMuted dark:text-gray-400">
            {translatedTexts.platform || "Issue Reporting Platform"}
          </p>
        </div>

        {/* COMPANY */}

        <div>
          <h4 className="font-semibold mb-3 text-textDark dark:text-white">
            {translatedTexts.company || "Company"}
          </h4>

          <div className="flex flex-col gap-2 text-sm">
            <Link
              href="/about"
              className="
                text-textMuted
                dark:text-gray-400

                hover:text-navyMid
                dark:hover:text-blue-400

                transition
              "
            >
              {translatedTexts.about || "About Us"}
            </Link>

            <Link
              href="/plans"
              className="
                text-textMuted
                dark:text-gray-400

                hover:text-navyMid
                dark:hover:text-blue-400

                transition
              "
            >
              {translatedTexts.plans || "Plans"}
            </Link>

            <Link
              href="/contact"
              className="
                text-textMuted
                dark:text-gray-400

                hover:text-navyMid
                dark:hover:text-blue-400

                transition
              "
            >
              {translatedTexts.contact || "Contact"}
            </Link>

            <Link
              href="/terms"
              className="
                text-textMuted
                dark:text-gray-400

                hover:text-navyMid
                dark:hover:text-blue-400

                transition
              "
            >
              {translatedTexts.terms || "Terms & Conditions"}
            </Link>
          </div>
        </div>

        {/* CONTACT */}

        <div>
          <h4 className="font-semibold mb-3 text-textDark dark:text-white">
            {translatedTexts.contactInfo || "Contact Information"}
          </h4>

          <div className="text-sm space-y-2 text-textMuted dark:text-gray-400">
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt />
              Kathmandu, Nepal
            </p>

            <p className="flex items-center gap-2">
              <FaPhone />
              +977 9852347895
            </p>

            <p className="flex items-center gap-2">
              <FaEnvelope />
              nagarconnect@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM */}

      <div className="text-center mt-10 text-xs text-gray-500 dark:text-gray-500">
        {translatedTexts.copyright ||
          "© 2026 NagarConnect. All rights reserved."}
      </div>
    </footer>
  );
}

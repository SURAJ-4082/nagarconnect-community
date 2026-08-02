"use client";

import { useEffect, useState } from "react";

import { useGetMyIssuesQuery } from "@/redux/api/issueApi";

import { MdOutlineReport, MdCheckCircle, MdPending } from "react-icons/md";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function ProfileStats() {
  const { language } = useLanguage();

  const [t, setT] = useState<any>({});

  const { data } = useGetMyIssuesQuery(1);

  const issues = data?.issues || [];

  const total = issues.length;

  const resolved = issues.filter((i: any) => i.status === "Resolved").length;

  const active = issues.filter((i: any) =>
    ["Submitted", "Assigned", "In Progress"].includes(i.status),
  ).length;

  useEffect(() => {
    async function loadTranslations() {
      setT({
        statistics: await translateText("Statistics", language),

        totalReports: await translateText("Total Reports", language),

        resolvedIssues: await translateText("Resolved Issues", language),

        activeReports: await translateText("Active Reports", language),
      });
    }

    loadTranslations();
  }, [language]);

  return (
    <div
      className="
        bg-white
        dark:bg-[#1f2937]

        border
        border-gray-200
        dark:border-gray-700

        rounded-2xl
        shadow-sm

        p-4
        sm:p-6

        transition-colors
      "
    >
      {/* HEADER */}

      <div className="mb-5">
        <h2
          className="
            text-lg
            sm:text-xl

            font-semibold

            text-textDark
            dark:text-white
          "
        >
          {t.statistics}
        </h2>
      </div>

      {/* STATS */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3

          gap-4
        "
      >
        <StatCard
          icon={<MdOutlineReport size={28} className="text-navyMid" />}
          iconBg="bg-blue-50 dark:bg-[#26354d]"
          value={total}
          label={t.totalReports}
        />

        <StatCard
          icon={<MdCheckCircle size={28} className="text-green-500" />}
          iconBg="bg-green-50 dark:bg-[#1d3b2f]"
          value={resolved}
          label={t.resolvedIssues}
        />

        <StatCard
          icon={<MdPending size={28} className="text-amber-500" />}
          iconBg="bg-amber-50 dark:bg-[#3d3220]"
          value={active}
          label={t.activeReports}
        />
      </div>
    </div>
  );
}

function StatCard({
  icon,
  iconBg,
  value,
  label,
}: {
  icon: React.ReactNode;

  iconBg: string;

  value: number;

  label: string;
}) {
  return (
    <div
      className="
        bg-gray-50
        dark:bg-[#111827]

        border
        border-gray-100
        dark:border-gray-700

        rounded-2xl

        p-5

        flex
        flex-col
        items-center
        justify-center

        text-center

        transition-all
      "
    >
      {/* ICON */}

      <div
        className={`
          w-14
          h-14

          rounded-full

          flex
          items-center
          justify-center

          mb-3

          ${iconBg}
        `}
      >
        {icon}
      </div>

      {/* VALUE */}

      <span
        className="
          text-2xl
          sm:text-3xl

          font-bold

          text-textDark
          dark:text-white
        "
      >
        {value}
      </span>

      {/* LABEL */}

      <span
        className="
          mt-1

          text-sm
          sm:text-[15px]

          text-textMuted
          dark:text-gray-300
        "
      >
        {label}
      </span>
    </div>
  );
}

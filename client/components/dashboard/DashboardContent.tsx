"use client";

import { useRouter } from "next/navigation";

import { useSelector } from "react-redux";

import { RootState } from "@/redux/store";

import { useGetAllIssuesQuery } from "@/redux/api/issueApi";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

import { useEffect, useState } from "react";

export default function DashboardContent() {
  const router = useRouter();

  const { language } = useLanguage();

  const user = useSelector((state: RootState) => state.auth.user);

  const { data, isLoading } = useGetAllIssuesQuery();

  const issues = data?.issues || [];

  const [texts, setTexts] = useState<any>({});

  /*
    DYNAMIC GREETING
  */

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  }

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const translated = {
        greeting: await translateText(greeting, language),

        communityOverview: await translateText(
          "Community issue overview",
          language,
        ),

        totalReports: await translateText("Total Reports", language),

        inProgress: await translateText("In Progress", language),

        resolved: await translateText("Resolved", language),

        recentReports: await translateText("Recent Reports", language),

        title: await translateText("Title", language),

        status: await translateText("Status", language),

        date: await translateText("Date", language),

        reportIssue: await translateText("Report New Issue", language),

        recentUpdates: await translateText("Recent Updates", language),

        loading: await translateText("Loading dashboard...", language),

        submitted: await translateText("Submitted", language),

        assigned: await translateText("Assigned", language),

        closed: await translateText("Closed", language),
      };

      setTexts(translated);
    }

    loadTranslations();
  }, [language, greeting]);

  /*
    STATS
  */

  const total = issues.length;

  const inProgress = issues.filter(
    (i: any) => i.status === "In Progress",
  ).length;

  const resolved = issues.filter((i: any) => i.status === "Resolved").length;

  if (isLoading) {
    return (
      <div className="p-6 text-textDark dark:text-white">
        {texts.loading || "Loading dashboard..."}
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* HEADER */}

      <div>
        <h1
          className="
            text-3xl
            sm:text-4xl
            font-bold

            leading-tight

            text-textDark
            dark:text-white
          "
        >
          {texts.greeting || greeting}, {user?.fullName || "User"}!
        </h1>

        <p
          className="
            mt-2

            text-sm
            sm:text-base

            text-textMuted
            dark:text-gray-300
          "
        >
          {texts.communityOverview}
        </p>
      </div>

      {/* STATS */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-5
        "
      >
        <Card title={texts.totalReports} value={total} color="blue" />

        <Card title={texts.inProgress} value={inProgress} color="orange" />

        <Card title={texts.resolved} value={resolved} color="green" />
      </div>

      {/* MAIN */}

      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-6
        "
      >
        {/* LEFT */}

        <div
          className="
            xl:col-span-2

            rounded-2xl
            border

            bg-white
            dark:bg-[#1f2937]

            border-gray-200
            dark:border-gray-700

            overflow-hidden
          "
        >
          <div
            className="
              px-5
              py-4

              border-b

              border-gray-200
              dark:border-gray-700

              font-semibold

              text-textDark
              dark:text-white
            "
          >
            {texts.recentReports}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead
                className="
                  bg-gray-100
                  dark:bg-[#111827]
                "
              >
                <tr>
                  <th
                    className="
                      p-4
                      text-left

                      text-textDark
                      dark:text-gray-200
                    "
                  >
                    {texts.title}
                  </th>

                  <th
                    className="
                      text-center

                      text-textDark
                      dark:text-gray-200
                    "
                  >
                    {texts.status}
                  </th>

                  <th
                    className="
                      text-center

                      text-textDark
                      dark:text-gray-200
                    "
                  >
                    {texts.date}
                  </th>
                </tr>
              </thead>

              <tbody>
                {issues.slice(0, 5).map((issue: any) => (
                  <tr
                    key={issue._id}
                    className="
                        border-t

                        border-gray-200
                        dark:border-gray-700
                      "
                  >
                    <td
                      className="
                          p-4

                          text-textDark
                          dark:text-white
                        "
                    >
                      {issue.title}
                    </td>

                    <td className="text-center">
                      <StatusBadge status={issue.status} texts={texts} />
                    </td>

                    <td
                      className="
                          text-center

                          text-textMuted
                          dark:text-gray-300
                        "
                    >
                      {new Date(issue.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT */}

        <div className="space-y-5">
          <button
            onClick={() => router.push("/dashboard/submit-issue")}
            className="
              w-full

              bg-navyMid
              hover:bg-navyDark

              text-white

              py-3
              rounded-xl

              transition
            "
          >
            + {texts.reportIssue}
          </button>

          <div
            className="
              rounded-2xl
              border

              bg-white
              dark:bg-[#1f2937]

              border-gray-200
              dark:border-gray-700

              p-5
            "
          >
            <h3
              className="
                font-semibold
                mb-5

                text-textDark
                dark:text-white
              "
            >
              {texts.recentUpdates}
            </h3>

            <div className="space-y-4">
              {issues.slice(0, 3).map((issue: any) => (
                <Update key={issue._id} issue={issue} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* CARD */

function Card({ title, value, color }: any) {
  const map: any = {
    blue: "bg-blue-100 dark:bg-blue-900/30",

    orange: "bg-orange-100 dark:bg-orange-900/30",

    green: "bg-green-100 dark:bg-green-900/30",
  };

  return (
    <div
      className="
        rounded-2xl
        border

        bg-white
        dark:bg-[#1f2937]

        border-gray-200
        dark:border-gray-700

        p-6
      "
    >
      <div
        className={`
          w-14
          h-14
          rounded-2xl
          mb-5

          ${map[color]}
        `}
      />

      <h2
        className="
          text-4xl
          font-bold

          text-textDark
          dark:text-white
        "
      >
        {value}
      </h2>

      <p
        className="
          mt-2

          text-textMuted
          dark:text-gray-300
        "
      >
        {title}
      </p>
    </div>
  );
}

/* STATUS */

function StatusBadge({ status, texts }: any) {
  const map: any = {
    Submitted: "bg-blue-500",

    "In Progress": "bg-orange-500",

    Resolved: "bg-green-500",

    Assigned: "bg-purple-500",

    Closed: "bg-gray-500",
  };

  const translatedStatus: any = {
    Submitted: texts.submitted,

    "In Progress": texts.inProgress,

    Resolved: texts.resolved,

    Assigned: texts.assigned,

    Closed: texts.closed,
  };

  return (
    <span
      className={`
        inline-block

        text-white
        text-xs

        px-3
        py-1

        rounded-full

        ${map[status]}
      `}
    >
      {translatedStatus[status] || status}
    </span>
  );
}

/* UPDATE */

function Update({ issue }: any) {
  return (
    <div
      className="
        flex
        gap-3

        border-b

        border-gray-200
        dark:border-gray-700

        pb-4
      "
    >
      {issue.image && (
        <img
          src={issue.image}
          alt="issue"
          className="
            w-12
            h-12

            rounded-lg
            object-cover
          "
        />
      )}

      <div className="flex-1 min-w-0">
        <p
          className="
            font-medium
            text-sm

            truncate

            text-textDark
            dark:text-white
          "
        >
          {issue.title}
        </p>

        <p
          className="
            text-xs
            mt-1

            text-textMuted
            dark:text-gray-400
          "
        >
          {new Date(issue.createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}

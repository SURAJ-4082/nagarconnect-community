"use client";

import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";

import { useGetMyIssuesQuery } from "@/redux/api/issueApi";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function MyReportsPage() {
  const router = useRouter();

  const { language } = useLanguage();

  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");

  const [translatedTexts, setTranslatedTexts] = useState<any>({});

  const { data, isLoading } = useGetMyIssuesQuery(page);

  const issues = data?.issues || [];

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        myReports: await translateText("My Reports", language),

        trackReports: await translateText(
          "Track and manage your submitted issues",
          language,
        ),

        searchReports: await translateText("Search reports...", language),

        noReports: await translateText("No reports found", language),

        title: await translateText("Title", language),

        status: await translateText("Status", language),

        date: await translateText("Date", language),

        action: await translateText("Action", language),

        viewDetails: await translateText("View Details", language),

        showing: await translateText("Showing", language),

        of: await translateText("of", language),

        results: await translateText("results", language),

        loading: await translateText("Loading...", language),

        Submitted: await translateText("Submitted", language),

        Assigned: await translateText("Assigned", language),

        InProgress: await translateText("In Progress", language),

        Resolved: await translateText("Resolved", language),

        Closed: await translateText("Closed", language),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  /*
    FILTER
  */

  const filteredIssues = issues.filter((issue: any) =>
    issue.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (isLoading) {
    return (
      <div className="p-6 text-textDark dark:text-white">
        {translatedTexts.loading || "Loading..."}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-textDark dark:text-white">
          {translatedTexts.myReports || "My Reports"}
        </h1>

        <p className="text-sm text-textMuted dark:text-gray-300 mt-1">
          {translatedTexts.trackReports ||
            "Track and manage your submitted issues"}
        </p>
      </div>

      {/* SEARCH */}

      <div>
        <input
          type="text"
          placeholder={translatedTexts.searchReports || "Search reports..."}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full

            px-4
            py-3

            rounded-xl
            border

            bg-white
            dark:bg-[#1f2937]

            border-gray-200
            dark:border-gray-700

            text-textDark
            dark:text-white

            placeholder:text-gray-400
            dark:placeholder:text-gray-500

            outline-none

            focus:ring-2
            focus:ring-navyMid
          "
        />
      </div>

      {/* MOBILE CARDS */}

      <div className="grid grid-cols-1 md:hidden gap-4">
        {filteredIssues.length === 0 ? (
          <div
            className="
              rounded-2xl
              border

              bg-white
              dark:bg-[#1f2937]

              border-gray-200
              dark:border-gray-700

              p-8
              text-center

              text-textMuted
              dark:text-gray-400
            "
          >
            {translatedTexts.noReports || "No reports found"}
          </div>
        ) : (
          filteredIssues.map((issue: any) => (
            <div
              key={issue._id}
              className="
                rounded-2xl
                border
                shadow-sm

                bg-white
                dark:bg-[#1f2937]

                border-gray-200
                dark:border-gray-700

                overflow-hidden
              "
            >
              {issue.images?.length > 0 && (
                <img
                  src={issue.images[0]}
                  alt={issue.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-4 space-y-3">
                <div>
                  <h2 className="font-semibold text-textDark dark:text-white">
                    {issue.title}
                  </h2>

                  <p className="text-xs text-textMuted dark:text-gray-400 mt-1">
                    {new Date(issue.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <StatusBadge
                  status={issue.status}
                  translatedTexts={translatedTexts}
                />

                <button
                  onClick={() => router.push(`/dashboard/report/${issue._id}`)}
                  className="
                    w-full

                    bg-navyMid
                    hover:bg-navyDark

                    text-white
                    text-sm

                    py-2.5
                    rounded-xl

                    transition
                  "
                >
                  {translatedTexts.viewDetails || "View Details"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* DESKTOP TABLE */}

      <div
        className="
          hidden
          md:block

          rounded-2xl
          border
          shadow-sm
          overflow-hidden

          bg-white
          dark:bg-[#1f2937]

          border-gray-200
          dark:border-gray-700
        "
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead className="bg-gray-100 dark:bg-[#111827]">
              <tr>
                <th className="p-4 text-left text-textDark dark:text-white">
                  {translatedTexts.title || "Title"}
                </th>

                <th className="text-center text-textDark dark:text-white">
                  {translatedTexts.status || "Status"}
                </th>

                <th className="text-center text-textDark dark:text-white">
                  {translatedTexts.date || "Date"}
                </th>

                <th className="text-center text-textDark dark:text-white">
                  {translatedTexts.action || "Action"}
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredIssues.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="
                      text-center
                      p-8

                      text-textMuted
                      dark:text-gray-400
                    "
                  >
                    {translatedTexts.noReports || "No reports found"}
                  </td>
                </tr>
              ) : (
                filteredIssues.map((issue: any) => (
                  <tr
                    key={issue._id}
                    className="
                      border-t
                      border-gray-100
                      dark:border-gray-700

                      hover:bg-gray-50
                      dark:hover:bg-[#111827]

                      transition
                    "
                  >
                    {/* TITLE */}

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {issue.images?.length > 0 && (
                          <img
                            src={issue.images[0]}
                            alt={issue.title}
                            className="
                              w-14
                              h-14
                              rounded-lg
                              object-cover
                            "
                          />
                        )}

                        <div>
                          <p className="font-medium text-textDark dark:text-white">
                            {issue.title}
                          </p>

                          <p className="text-xs text-textMuted dark:text-gray-400 mt-1">
                            {issue.category}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* STATUS */}

                    <td className="text-center">
                      <StatusBadge
                        status={issue.status}
                        translatedTexts={translatedTexts}
                      />
                    </td>

                    {/* DATE */}

                    <td className="text-center text-textMuted dark:text-gray-300">
                      {new Date(issue.createdAt).toLocaleDateString()}
                    </td>

                    {/* ACTION */}

                    <td className="text-center">
                      <button
                        onClick={() =>
                          router.push(`/dashboard/report/${issue._id}`)
                        }
                        className="
                          text-navyMid
                          hover:underline
                          font-medium
                        "
                      >
                        {translatedTexts.viewDetails || "View Details"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}

        <div
          className="
            flex
            flex-col
            sm:flex-row

            gap-4

            justify-between
            items-center

            p-4

            border-t
            border-gray-100
            dark:border-gray-700
          "
        >
          <span className="text-sm text-textMuted dark:text-gray-300">
            {translatedTexts.showing || "Showing"} {filteredIssues.length}{" "}
            {translatedTexts.of || "of"} {data?.totalPages * 10 || 0}{" "}
            {translatedTexts.results || "results"}
          </span>

          {/* PAGINATION */}

          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="
                px-3
                py-1.5

                rounded-lg
                border

                bg-white
                dark:bg-[#111827]

                border-gray-200
                dark:border-gray-700

                text-textDark
                dark:text-white

                disabled:opacity-50
              "
            >
              ‹
            </button>

            <button
              className="
                px-3
                py-1.5

                rounded-lg

                bg-navyMid
                text-white
              "
            >
              {data?.currentPage}
            </button>

            <button
              disabled={page === data?.totalPages}
              onClick={() => setPage(page + 1)}
              className="
                px-3
                py-1.5

                rounded-lg
                border

                bg-white
                dark:bg-[#111827]

                border-gray-200
                dark:border-gray-700

                text-textDark
                dark:text-white

                disabled:opacity-50
              "
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* STATUS BADGE */

function StatusBadge({
  status,
  translatedTexts,
}: {
  status: string;
  translatedTexts: any;
}) {
  const map: Record<string, string> = {
    Submitted: "bg-blue-500",
    Assigned: "bg-purple-500",
    "In Progress": "bg-orange-500",
    Resolved: "bg-green-500",
    Closed: "bg-gray-500",
  };

  const translatedStatus: any = {
    Submitted: translatedTexts.Submitted || "Submitted",

    Assigned: translatedTexts.Assigned || "Assigned",

    "In Progress": translatedTexts.InProgress || "In Progress",

    Resolved: translatedTexts.Resolved || "Resolved",

    Closed: translatedTexts.Closed || "Closed",
  };

  return (
    <span
      className={`
        inline-block

        text-white
        px-3
        py-1

        rounded-full

        text-xs
        font-medium

        ${map[status]}
      `}
    >
      {translatedStatus[status] || status}
    </span>
  );
}

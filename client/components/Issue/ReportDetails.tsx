"use client";

import { useParams, useRouter } from "next/navigation";

import {
  useGetIssueByIdQuery,
  useDeleteIssueMutation,
} from "@/redux/api/issueApi";

import { useState, useEffect } from "react";

import toast from "react-hot-toast";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function ReportDetailPage() {
  const { id } = useParams();

  const router = useRouter();

  const { language } = useLanguage();

  const { data, isLoading } = useGetIssueByIdQuery(id);

  const [deleteIssue, { isLoading: deleting }] = useDeleteIssueMutation();

  const [showModal, setShowModal] = useState(false);

  const [translatedTexts, setTranslatedTexts] = useState<any>({});

  /*
    TRANSLATIONS
  */

  useEffect(() => {
    async function loadTranslations() {
      const result = {
        loading: await translateText("Loading...", language),

        issueNotFound: await translateText("Issue not found", language),

        back: await translateText("Back", language),

        delete: await translateText("Delete", language),

        deleting: await translateText("Deleting...", language),

        deleteIssue: await translateText("Delete Issue", language),

        deleteConfirm: await translateText(
          "Are you sure you want to delete this issue? This action cannot be undone.",
          language,
        ),

        cancel: await translateText("Cancel", language),

        category: await translateText("Category", language),

        priority: await translateText("Priority", language),

        status: await translateText("Status", language),

        department: await translateText("Department", language),

        location: await translateText("Location", language),

        date: await translateText("Date", language),

        description: await translateText("Description", language),

        Submitted: await translateText("Submitted", language),

        Assigned: await translateText("Assigned", language),

        InProgress: await translateText("In Progress", language),

        Resolved: await translateText("Resolved", language),

        Closed: await translateText("Closed", language),

        Low: await translateText("Low", language),

        Medium: await translateText("Medium", language),

        High: await translateText("High", language),
      };

      setTranslatedTexts(result);
    }

    loadTranslations();
  }, [language]);

  if (isLoading) {
    return (
      <div className="p-6 text-textDark dark:text-white">
        {translatedTexts.loading || "Loading..."}
      </div>
    );
  }

  const issue = data?.issue;

  if (!issue) {
    return (
      <div className="p-6 text-textDark dark:text-white">
        {translatedTexts.issueNotFound || "Issue not found"}
      </div>
    );
  }

  const translatedStatus: any = {
    Submitted: translatedTexts.Submitted || "Submitted",

    Assigned: translatedTexts.Assigned || "Assigned",

    "In Progress": translatedTexts.InProgress || "In Progress",

    Resolved: translatedTexts.Resolved || "Resolved",

    Closed: translatedTexts.Closed || "Closed",
  };

  const translatedPriority: any = {
    Low: translatedTexts.Low || "Low",

    Medium: translatedTexts.Medium || "Medium",

    High: translatedTexts.High || "High",
  };

  const handleDelete = async () => {
    try {
      await deleteIssue(issue._id).unwrap();

      toast.success("Issue deleted");

      router.push("/dashboard/my-reports");
    } catch (err: any) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  return (
    <>
      <div
        className="
          max-w-6xl
          mx-auto

          rounded-2xl
          border
          shadow-sm

          bg-white
          dark:bg-[#1f2937]

          border-gray-200
          dark:border-gray-700

          p-4
          sm:p-6
        "
      >
        {/* HEADER */}

        <div
          className="
            flex
            flex-col
            sm:flex-row

            gap-4

            justify-between
            sm:items-center

            mb-6
          "
        >
          <button
            onClick={() => router.back()}
            className="
              w-fit

              text-sm
              text-textMuted
              dark:text-gray-300

              hover:underline
            "
          >
            ← {translatedTexts.back || "Back"}
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="
              w-fit

              text-sm
              text-red-500

              hover:underline
            "
          >
            {translatedTexts.delete || "Delete"}
          </button>
        </div>

        {/* IMAGE GALLERY */}

        {issue.images?.length > 0 && (
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3

              gap-4
              mb-8
            "
          >
            {issue.images.map((img: string, index: number) => (
              <img
                key={index}
                src={img}
                alt={`issue-${index}`}
                className="
                    w-full
                    h-64
                    sm:h-72

                    object-cover
                    rounded-2xl

                    border
                    border-gray-200
                    dark:border-gray-700
                  "
              />
            ))}
          </div>
        )}

        {/* TITLE */}

        <div className="mb-8">
          <h1
            className="
              text-2xl
              sm:text-3xl

              font-bold

              text-textDark
              dark:text-white
            "
          >
            {issue.title}
          </h1>
        </div>

        {/* DETAILS */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3

            gap-4
            mb-8
          "
        >
          <Detail
            label={translatedTexts.category || "Category"}
            value={issue.category}
          />

          <Detail
            label={translatedTexts.priority || "Priority"}
            value={
              translatedPriority[issue.priorityLevel] || issue.priorityLevel
            }
          />

          <Detail
            label={translatedTexts.status || "Status"}
            value={translatedStatus[issue.status] || issue.status}
          />

          <Detail
            label={translatedTexts.department || "Department"}
            value={issue.department}
          />

          <Detail
            label={translatedTexts.location || "Location"}
            value={issue.location || "N/A"}
          />

          <Detail
            label={translatedTexts.date || "Date"}
            value={new Date(issue.createdAt).toLocaleString()}
          />
        </div>

        {/* DESCRIPTION */}

        <div>
          <h2
            className="
              text-lg
              sm:text-xl

              font-semibold

              text-textDark
              dark:text-white

              mb-3
            "
          >
            {translatedTexts.description || "Description"}
          </h2>

          <p
            className="
              text-textMuted
              dark:text-gray-300

              leading-relaxed

              whitespace-pre-wrap
            "
          >
            {issue.description}
          </p>
        </div>
      </div>

      {/* DELETE MODAL */}

      {showModal && (
        <div
          className="
            fixed
            inset-0

            bg-black/50

            flex
            items-center
            justify-center

            z-50

            p-4
          "
        >
          <div
            className="
              w-full
              max-w-md

              rounded-2xl
              border
              shadow-lg

              bg-white
              dark:bg-[#1f2937]

              border-gray-200
              dark:border-gray-700

              p-5
              sm:p-6
            "
          >
            <h2
              className="
                text-xl
                font-semibold

                text-textDark
                dark:text-white

                mb-3
              "
            >
              {translatedTexts.deleteIssue || "Delete Issue"}
            </h2>

            <p
              className="
                text-sm

                text-textMuted
                dark:text-gray-300

                mb-6
              "
            >
              {translatedTexts.deleteConfirm ||
                "Are you sure you want to delete this issue?"}
            </p>

            <div
              className="
                flex
                flex-col-reverse
                sm:flex-row

                gap-3

                justify-end
              "
            >
              <button
                onClick={() => setShowModal(false)}
                className="
                  w-full
                  sm:w-auto

                  px-4
                  py-2.5

                  rounded-lg
                  border

                  bg-white
                  dark:bg-[#111827]

                  border-gray-200
                  dark:border-gray-700

                  text-textDark
                  dark:text-white
                "
              >
                {translatedTexts.cancel || "Cancel"}
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="
                  w-full
                  sm:w-auto

                  px-4
                  py-2.5

                  rounded-lg

                  bg-red-600
                  hover:bg-red-700

                  text-white

                  transition
                "
              >
                {deleting
                  ? translatedTexts.deleting || "Deleting..."
                  : translatedTexts.delete || "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* DETAIL CARD */

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="
        rounded-xl
        border

        bg-gray-50
        dark:bg-[#111827]

        border-gray-200
        dark:border-gray-700

        p-4
      "
    >
      <p
        className="
          text-xs

          text-textMuted
          dark:text-gray-400

          mb-1
        "
      >
        {label}
      </p>

      <p
        className="
          font-medium

          text-textDark
          dark:text-white

          break-words
        "
      >
        {value}
      </p>
    </div>
  );
}

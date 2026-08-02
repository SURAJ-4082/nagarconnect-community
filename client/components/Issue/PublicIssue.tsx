"use client";

import { useState, useRef, useEffect } from "react";

import { useSelector } from "react-redux";

import { RootState } from "@/redux/store";

import {
  useGetAllIssuesQuery,
  useLikeIssueMutation,
  useCommentIssueMutation,
  useEditCommentMutation,
  useDeleteCommentMutation,
  useReplyIssueMutation,
  useEditReplyMutation,
  useDeleteReplyMutation,
} from "@/redux/api/issueApi";

import {
  FaThumbsUp,
  FaRegThumbsUp,
  FaComment,
  FaRegComment,
  FaTrash,
  FaPencilAlt,
  FaCheck,
  FaTimes,
  FaReply,
} from "react-icons/fa";

import { MdVerified } from "react-icons/md";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

/* ========================= */
/* AVATAR */
/* ========================= */

function Avatar({
  src,
  name,
  size = "md",
}: {
  src?: string;
  name?: string;
  size?: "sm" | "md";
}) {
  const [broken, setBroken] = useState(false);

  const dim = size === "sm" ? "w-8 h-8 text-xs" : "w-10 h-10 text-sm";

  const initials =
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  if (!src || broken) {
    return (
      <div
        className={`
          ${dim}

          rounded-full
          bg-navyDark
          text-white

          flex
          items-center
          justify-center

          font-semibold
          flex-shrink-0
        `}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setBroken(true)}
      className={`
        ${dim}

        rounded-full
        object-cover
        flex-shrink-0
      `}
    />
  );
}

/* ========================= */
/* COMMENT TEXT */
/* ========================= */

function CommentText({ text }: { text: string }) {
  const parts = text.split(/(@\w[\w\s]*)/g);

  return (
    <span>
      {parts.map((part, i) =>
        part.startsWith("@") ? (
          <span key={i} className="text-navyMid font-medium">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}

/* ========================= */
/* MENTION INPUT */
/* ========================= */

function MentionInput({
  value,
  onChange,
  placeholder,
  mentionUsers,
  onSubmit,
}: any) {
  const [showDropdown, setShowDropdown] = useState(false);

  const [mentionQuery, setMentionQuery] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = mentionUsers.filter(
    (u: any) =>
      u.fullName?.toLowerCase().includes(mentionQuery.toLowerCase()) ||
      u.userName?.toLowerCase().includes(mentionQuery.toLowerCase()),
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    onChange(val);

    const atIndex = val.lastIndexOf("@");

    if (atIndex !== -1) {
      const query = val.slice(atIndex + 1);

      if (!query.includes(" ")) {
        setMentionQuery(query);

        setShowDropdown(true);

        return;
      }
    }

    setShowDropdown(false);
  };

  const pickMention = (user: any) => {
    const atIndex = value.lastIndexOf("@");

    const before = value.slice(0, atIndex);

    onChange(`${before}@${user.fullName} `);

    setShowDropdown(false);

    inputRef.current?.focus();
  };

  return (
    <div className="relative flex-1">
      <input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSubmit?.();
          }
        }}
        placeholder={placeholder}
        className="
          w-full

          rounded-full
          border

          bg-white
          dark:bg-[#111827]

          border-gray-200
          dark:border-gray-700

          text-textDark
          dark:text-white

          px-4
          py-2.5

          text-sm

          outline-none

          focus:border-navyMid
          focus:ring-1
          focus:ring-navyMid

          transition
        "
      />

      {showDropdown && filtered.length > 0 && (
        <div
          className="
            absolute
            bottom-full
            left-0

            mb-2

            w-full
            sm:w-72

            rounded-2xl
            border
            shadow-lg

            bg-white
            dark:bg-[#1f2937]

            border-gray-200
            dark:border-gray-700

            z-50
            overflow-hidden
          "
        >
          {filtered.map((u: any) => (
            <button
              key={u._id}
              onMouseDown={() => pickMention(u)}
              className="
                w-full

                flex
                items-center
                gap-2

                px-3
                py-2

                hover:bg-gray-100
                dark:hover:bg-[#111827]

                transition
              "
            >
              <Avatar src={u.avatar} name={u.fullName} size="sm" />

              <div className="text-left">
                <p className="text-sm font-medium text-textDark dark:text-white">
                  {u.fullName}
                </p>

                <p className="text-xs text-gray-400">@{u.userName}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ========================= */
/* MAIN PAGE */
/* ========================= */

export default function PublicIssuesPage() {
  const { language } = useLanguage();

  const [t, setT] = useState<any>({});

  const { data, isLoading } = useGetAllIssuesQuery();

  useEffect(() => {
    async function load() {
      setT({
        loading: await translateText("Loading issues...", language),

        comments: await translateText("comments", language),

        comment: await translateText("comment", language),

        reply: await translateText("Reply", language),

        replies: await translateText("replies", language),

        hideReplies: await translateText("Hide replies", language),

        writeComment: await translateText("Write a comment...", language),

        post: await translateText("Post", language),

        send: await translateText("Send", language),

        noComments: await translateText(
          "No comments yet. Be the first!",
          language,
        ),
      });
    }

    load();
  }, [language]);

  if (isLoading) {
    return (
      <div className="p-6 text-center text-textMuted dark:text-gray-300">
        {t.loading || "Loading issues..."}
      </div>
    );
  }

  return (
    <div
      className="
        p-3
        sm:p-5

        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-3
        2xl:grid-cols-4

        gap-5
      "
    >
      {data?.issues?.map((issue: any) => (
        <IssueCard key={issue._id} issue={issue} t={t} />
      ))}
    </div>
  );
}

/* ========================= */
/* ISSUE CARD */
/* ========================= */

function IssueCard({ issue, t }: { issue: any; t: any }) {
  const currentUser = useSelector((state: RootState) => state.auth.user);

  const [likeIssue] = useLikeIssueMutation();

  const [commentIssue] = useCommentIssueMutation();

  const [commentText, setCommentText] = useState("");

  const [showComments, setShowComments] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [selectedImage, setSelectedImage] = useState(0);

  const isLiked = issue.likes?.some(
    (id: any) => id === currentUser?._id || id?._id === currentUser?._id,
  );

  const mentionUsers: any[] = [];

  const seen = new Set();

  issue.comments?.forEach((c: any) => {
    if (c.user && !seen.has(c.user._id)) {
      seen.add(c.user._id);

      mentionUsers.push(c.user);
    }
  });

  const handleComment = async () => {
    if (!commentText.trim()) return;

    setSubmitting(true);

    await commentIssue({
      id: issue._id,
      text: commentText,
    });

    setCommentText("");

    setSubmitting(false);
  };

  return (
    <div
      className="
        rounded-2xl
        border
        shadow-sm
        overflow-hidden

        bg-white
        dark:bg-[#1f2937]

        border-gray-200
        dark:border-gray-700

        flex
        flex-col
      "
    >
      {/* IMAGE */}

      {issue.images?.length > 0 && (
        <div>
          <img
            src={issue.images[selectedImage]}
            alt={issue.title}
            className="
              w-full
              h-56
              sm:h-64

              object-cover
            "
          />

          {/* THUMBNAILS */}

          {issue.images.length > 1 && (
            <div
              className="
                flex
                gap-2

                overflow-x-auto

                p-2

                bg-gray-50
                dark:bg-[#111827]
              "
            >
              {issue.images.map((img: string, index: number) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setSelectedImage(index)}
                  className={`
                      w-16
                      h-16

                      rounded-xl
                      object-cover

                      cursor-pointer
                      flex-shrink-0

                      border-2

                      ${
                        selectedImage === index
                          ? "border-navyMid"
                          : "border-transparent"
                      }
                    `}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="p-4 flex flex-col flex-1">
        {/* HEADER */}

        <div className="flex items-center gap-2 mb-3">
          <Avatar
            src={issue.citizen?.avatar}
            name={issue.citizen?.fullName}
            size="sm"
          />

          <div>
            <p className="text-sm font-semibold text-textDark dark:text-white flex items-center gap-1">
              {issue.citizen?.fullName}

              {issue.citizen?.role === "admin" && (
                <MdVerified className="text-blue-500" size={14} />
              )}
            </p>

            <p className="text-xs text-gray-400">
              {new Date(issue.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* TITLE */}

        <h2 className="font-bold text-lg text-textDark dark:text-white">
          {issue.title}
        </h2>

        {/* LOCATION */}

        {issue.location && (
          <p className="text-xs text-gray-400 mt-1">{issue.location}</p>
        )}

        {/* DESCRIPTION */}

        <p
          className="
            text-sm
            text-gray-600
            dark:text-gray-300

            mt-2

            line-clamp-3
          "
        >
          {issue.description}
        </p>

        {/* ACTIONS */}

        <div
          className="
            flex
            items-center
            gap-5

            mt-4
            pt-4

            border-t
            border-gray-100
            dark:border-gray-700
          "
        >
          <button
            onClick={() => likeIssue(issue._id)}
            className={`
              flex
              items-center
              gap-1

              text-sm

              ${isLiked ? "text-navyMid" : "text-gray-400"}
            `}
          >
            {isLiked ? <FaThumbsUp size={15} /> : <FaRegThumbsUp size={15} />}

            {issue.likes?.length || 0}
          </button>

          <button
            onClick={() => setShowComments((p) => !p)}
            className="
              flex
              items-center
              gap-1

              text-sm
              text-gray-400
            "
          >
            {showComments ? (
              <FaComment size={15} />
            ) : (
              <FaRegComment size={15} />
            )}

            {issue.comments?.length || 0}
          </button>
        </div>

        {/* COMMENTS */}

        {showComments && (
          <div className="mt-4">
            <div className="space-y-3 max-h-72 overflow-y-auto">
              {issue.comments?.length === 0 && (
                <p className="text-xs text-gray-400 text-center">
                  {t.noComments}
                </p>
              )}

              {issue.comments?.map((c: any) => (
                <CommentItem
                  key={c._id}
                  comment={c}
                  issueId={issue._id}
                  currentUserId={currentUser?._id}
                />
              ))}
            </div>

            {/* INPUT */}

            <div className="flex gap-2 mt-4">
              <MentionInput
                value={commentText}
                onChange={setCommentText}
                placeholder={t.writeComment}
                mentionUsers={mentionUsers}
                onSubmit={handleComment}
              />

              <button
                onClick={handleComment}
                disabled={submitting || !commentText.trim()}
                className="
                  px-4
                  py-2

                  rounded-full

                  bg-navyMid
                  hover:bg-navyDark

                  text-white
                  text-sm

                  transition
                "
              >
                {t.post}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ========================= */
/* COMMENT ITEM */
/* ========================= */

function CommentItem({ comment }: any) {
  return (
    <div className="flex gap-2">
      <Avatar
        src={comment.user?.avatar}
        name={comment.user?.fullName}
        size="sm"
      />

      <div
        className="
          flex-1

          rounded-2xl
          rounded-tl-none

          px-3
          py-2

          bg-gray-50
          dark:bg-[#111827]

          border
          border-gray-100
          dark:border-gray-700
        "
      >
        <p className="text-xs font-semibold text-textDark dark:text-white">
          {comment.user?.fullName}
        </p>

        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
          <CommentText text={comment.text} />
        </p>
      </div>
    </div>
  );
}

  import { createApi } from "@reduxjs/toolkit/query/react";
  import { baseQueryWithReauth } from "./baseQuery";

  export const issueApi = createApi({
    reducerPath: "issueApi",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["Issues"],
    endpoints: (builder) => ({
      createIssue: builder.mutation({
        query: (formData: FormData) => ({
          url: "/issues",
          method: "POST",
          body: formData,
        }),
        invalidatesTags: ["Issues"],
      }),
      getCategories: builder.query({
        query: () => "/issues/categories",
      }),
      getMyIssues: builder.query({
        query: (page = 1) => `/issues?page=${page}`,
        providesTags: ["Issues"],
      }),
      getIssueById: builder.query({
        query: (id: string) => `/issues/${id}`,
        providesTags: ["Issues"],
      }),
      deleteIssue: builder.mutation({
        query: (id) => ({ url: `/issues/${id}`, method: "DELETE" }),
        invalidatesTags: ["Issues"],
      }),
      getAllIssues: builder.query<any, void>({
        query: () => "/issues/public",
        providesTags: ["Issues"],
      }),
      likeIssue: builder.mutation({
        query: (id) => ({ url: `/issues/${id}/like`, method: "PUT" }),
        invalidatesTags: ["Issues"],
      }),
      commentIssue: builder.mutation({
        query: ({ id, text }) => ({
          url: `/issues/${id}/comment`,
          method: "POST",
          body: { text },
        }),
        invalidatesTags: ["Issues"],
      }),
      editComment: builder.mutation({
        query: ({ id, commentId, text }) => ({
          url: `/issues/${id}/comment/${commentId}`,
          method: "PUT",
          body: { text },
        }),
        invalidatesTags: ["Issues"],
      }),
      deleteComment: builder.mutation({
        query: ({ id, commentId }) => ({
          url: `/issues/${id}/comment/${commentId}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Issues"],
      }),
      // Fixed URL to match backend
      replyIssue: builder.mutation({
        query: ({ id, commentId, text }) => ({
          url: `/issues/${id}/comment/${commentId}/reply`,
          method: "POST",
          body: { text },
        }),
        invalidatesTags: ["Issues"],
      }),
      editReply: builder.mutation({
        query: ({ id, commentId, replyId, text }) => ({
          url: `/issues/${id}/comment/${commentId}/reply/${replyId}`,
          method: "PUT",
          body: { text },
        }),
        invalidatesTags: ["Issues"],
      }),
      deleteReply: builder.mutation({
        query: ({ id, commentId, replyId }) => ({
          url: `/issues/${id}/comment/${commentId}/reply/${replyId}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Issues"],
      }),
    }),
  });

  export const {
    useCreateIssueMutation,
    useGetMyIssuesQuery,
    useGetIssueByIdQuery,
    useDeleteIssueMutation,
    useGetCategoriesQuery,
    useGetAllIssuesQuery,
    useLikeIssueMutation,
    useCommentIssueMutation,
    useEditCommentMutation,
    useDeleteCommentMutation,
    useReplyIssueMutation,
    useEditReplyMutation,
    useDeleteReplyMutation,
  } = issueApi;

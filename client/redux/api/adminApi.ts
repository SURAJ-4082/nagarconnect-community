import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQuery";

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["AdminUsers", "AdminStats", "AdminIssues"],
  endpoints: (builder) => ({
    getAdminStats: builder.query({
      query: () => "/admin/stats",
      providesTags: ["AdminStats"],
    }),
    getAllUsers: builder.query({
      query: ({ page = 1, search = "" } = {}) =>
        `/admin/users?page=${page}&search=${search}`,
      providesTags: ["AdminUsers"],
    }),
    getAllAdmins: builder.query({
      query: () => "/admin/users/admins",
    }),
    getSingleUser: builder.query({
      query: (id: string) => `/admin/users/${id}`,
    }),
    updateUserRole: builder.mutation({
      query: ({ id, role }) => ({
        url: `/admin/users/${id}/role`,
        method: "PUT",
        body: { role },
      }),
      invalidatesTags: ["AdminUsers"],
    }),
    deleteUserByAdmin: builder.mutation({
      query: (id: string) => ({
        url: `/admin/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminUsers", "AdminStats"],
    }),
    getAllIssuesAdmin: builder.query({
      query: ({ page = 1, search = "", status = "", category = "" } = {}) =>
        `/admin/issues?page=${page}&search=${search}&status=${status}&category=${category}`,
      providesTags: ["AdminIssues"],
    }),
    updateIssueAdmin: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/admin/issues/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["AdminIssues", "AdminStats"],
    }),
    getAuditLogs: builder.query({
      query: (id: string) => `/admin/issues/${id}/audit`,
    }),
    exportUsers: builder.query<any, void>({
      query: () => "/admin/export/users",
    }),
    exportIssues: builder.query<any, void>({
      query: () => "/admin/export/issues",
    }),
    createIssueByAdmin: builder.mutation({
      query: (formData: FormData) => ({
        url: "/admin/issues",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["AdminIssues", "AdminStats"],
    }),
  }),
});

export const {
  useGetAdminStatsQuery,
  useGetAllUsersQuery,
  useGetAllAdminsQuery,
  useGetSingleUserQuery,
  useUpdateUserRoleMutation,
  useDeleteUserByAdminMutation,
  useGetAllIssuesAdminQuery,
  useUpdateIssueAdminMutation,
  useLazyExportUsersQuery,
  useLazyExportIssuesQuery,
  useGetAuditLogsQuery,
  useExportIssuesQuery,
  useCreateIssueByAdminMutation,
} = adminApi;

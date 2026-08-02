import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./baseQuery";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Issues", "User"],
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (data) => ({
        url: "/auth/registration",
        method: "POST",
        body: data,
      }),
    }),
    activateUser: builder.mutation({
      query: (data) => ({
        url: "/auth/activate-user",
        method: "POST",
        body: data,
      }),
    }),
    loginUser: builder.mutation({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Issues", "User"],
    }),
    logoutUser: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "GET",
      }),
      invalidatesTags: ["Issues", "User"],
    }),
    forgotPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),
    resetPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "PUT",
        body: data,
      }),
    }),
    completeGoogleProfile: builder.mutation({
      query: (data) => ({
        url: "/auth/complete-profile",
        method: "PUT",
        body: data,
      }),
    }),
    getMe: builder.query({
      query: () => "/auth/me",
      providesTags: ["User"],
    }),
    updateUserInfo: builder.mutation({
      query: (data) => ({
        url: "/auth/update-user-info",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    updatePassword: builder.mutation({
      query: (data) => ({
        url: "/auth/update-user-password",
        method: "PUT",
        body: data,
      }),
    }),
    updateAvatar: builder.mutation({
      query: (data) => ({
        url: "/auth/update-avatar",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    updateNotificationSettings: builder.mutation({
      query: (data) => ({
        url: "/auth/notification-settings",
        method: "PUT",
        body: data,
      }),

      invalidatesTags: ["User"],
    }),
    deleteMe: builder.mutation({
      query: () => ({
        url: "/auth/delete-me",
        method: "DELETE",
      }),

      invalidatesTags: ["User", "Issues"],
    }),
    logoutAllDevices: builder.mutation({
      query: () => ({
        url: "/auth/logout-all",
        method: "POST",
      }),

      invalidatesTags: ["User", "Issues"],
    }),

    resetPreferences: builder.mutation({
      query: () => ({
        url: "/auth/reset-preferences",
        method: "PUT",
      }),

      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useActivateUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetMeQuery,
  useCompleteGoogleProfileMutation,
  useUpdateUserInfoMutation,
  useUpdatePasswordMutation,
  useUpdateAvatarMutation,
  useUpdateNotificationSettingsMutation,
  useDeleteMeMutation,
  useLogoutAllDevicesMutation,
  useResetPreferencesMutation,
} = authApi;

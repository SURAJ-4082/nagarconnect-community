import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout } from "../features/authSlice";

const getBaseUrl = () => {
  if (typeof window === "undefined") return "http://localhost:8000/api/v1";

  const hostname = window.location.hostname;

  // If accessing from localhost → use localhost
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:8000/api/v1";
  }

  // If accessing from any other device (mobile, another laptop) → use same host with port 8000
  return `http://${hostname}:8000/api/v1`;
};

const rawBaseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  credentials: "include",
});

export const baseQueryWithReauth: any = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result?.error?.status === 401) {
    console.log("Token expired → refreshing...");

    const refreshResult = await rawBaseQuery(
      { url: "/auth/refresh", method: "GET" },
      api,
      extraOptions,
    );

    if (refreshResult?.data) {
      console.log("Refresh success → retry");
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      console.log("Refresh failed → logout");
      api.dispatch(logout());
    }
  }

  return result;
};

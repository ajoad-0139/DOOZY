import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_DOOZY_API_BASE_URL,
    credentials: "include",
  }),
  tagTypes: ["Task"],
  keepUnusedDataFor: 60, 
  refetchOnReconnect: true,
  endpoints: () => ({}),
});
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_DOOZY_API_BASE_URL,
    credentials: "include", 
    // For JWT instead:
    // prepareHeaders: (headers, { getState }) => {
    //   const token = (getState() as RootState).utils.token;
    //   if (token) headers.set("Authorization", `Bearer ${token}`);
    //   return headers;
    // },
  }),
  tagTypes: ["Task"],
  keepUnusedDataFor: 60, 
  refetchOnReconnect: true,
  endpoints: () => ({}),
});
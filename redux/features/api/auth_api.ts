import type { User } from "@/types/user";
import { baseApi } from "./base_api";

type LoginInput = { username: string; password: string };
type RegisterInput = { username: string; email: string; password: string };

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<User, LoginInput>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      transformResponse: (res: { data: User }) => res.data,
    }),
    register: build.mutation<User, RegisterInput>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
      transformResponse: (res: { data: User }) => res.data,
    }),
    getMe: build.query<User, void>({
      query: () => "/auth/me",
      transformResponse: (res: { data: User }) => res.data,
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetMeQuery,
  useLogoutMutation,
} = authApi;
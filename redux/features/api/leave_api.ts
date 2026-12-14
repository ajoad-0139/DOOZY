import { baseApi } from "./base_api";
import type { ApiEnvelope } from "@/types/task";
import type { LeaveBalance, LeavePeriod, LeavePreview, LeaveRequest, LeaveStatus } from "@/types/leave";

export const leavesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLeaveBalances: build.query<LeaveBalance[], void>({
      query: () => "/leaves/balances",
      transformResponse: (res: ApiEnvelope<LeaveBalance[]>) => res.data,
      providesTags: ["Leave"],
    }),
    getLeaves: build.query<LeaveRequest[], { status?: LeaveStatus } | void>({
      query: (filters) => ({ url: "/leaves", params: filters?.status ? { status: filters.status } : {} }),
      transformResponse: (res: ApiEnvelope<LeaveRequest[]>) => res.data,
      providesTags: ["Leave"],
    }),
    getLeaveApprovals: build.query<LeaveRequest[], void>({
      query: () => "/leaves/approvals",
      transformResponse: (res: ApiEnvelope<LeaveRequest[]>) => res.data,
      providesTags: ["Leave"],
    }),
    previewLeave: build.query<LeavePreview, LeavePeriod>({
      query: (body) => ({ url: "/leaves/preview", method: "POST", body }),
      transformResponse: (res: ApiEnvelope<LeavePreview>) => res.data,
      providesTags: ["Leave"],
    }),
    applyLeave: build.mutation<LeaveRequest, FormData>({
      query: (body) => ({ url: "/leaves", method: "POST", body }),
      invalidatesTags: ["Leave"],
    }),
    actOnLeave: build.mutation<LeaveRequest, { id: string; action: "approve" | "reject" | "cancel"; comment?: string }>({
      query: ({ id, action, comment }) => ({ url: `/leaves/${id}/${action}`, method: "POST", body: { comment } }),
      invalidatesTags: ["Leave"],
    }),
  }),
});

export const {
  useGetLeaveBalancesQuery,
  useGetLeavesQuery,
  useGetLeaveApprovalsQuery,
  usePreviewLeaveQuery,
  useApplyLeaveMutation,
  useActOnLeaveMutation,
} = leavesApi;

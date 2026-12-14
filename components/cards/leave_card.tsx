'use client'

import { useActOnLeaveMutation } from "@/redux/features/api/leave_api";
import { leaveStatusColors, leaveTitle, formatLeaveDates } from "@/lib/leave";
import type { LeaveRequest } from "@/types/leave";

type Props = { leave: LeaveRequest; isApproval: boolean; onView: () => void };

const LeaveCard = ({ leave, isApproval, onView }: Props) => {
  const [act, { isLoading }] = useActOnLeaveMutation();
  const { id, status, reason, totalDays } = leave;
  const canCancel =
    !isApproval && (status === "pending" || (status === "approved" && leave.startDate > new Date().toLocaleDateString("en-CA")));

  return (
    <div className="w-full bg-[#f3efe3] flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between px-4 py-2 rounded-md shadow-md hover:shadow-lg">
      <div className="flex min-w-0 flex-1 flex-col items-start">
        <h3 className="w-full truncate text-sm font-semibold text-gray-500 mb-px">{leaveTitle(leave, isApproval)}</h3>
        <p className="w-full line-clamp-1 text-xs text-gray-500">{reason}</p>
        <div className="flex flex-wrap items-center gap-y-1 mt-0.5">
          <p className="text-xs text-gray-500">{formatLeaveDates(leave)}</p>
          <div className="w-px h-3 mx-2 bg-gray-600" />
          <p className="text-xs text-gray-500">{totalDays} {totalDays > 1 ? "days" : "day"}</p>
          <div className="w-px h-3 mx-2 bg-gray-600" />
          <p style={{ color: leaveStatusColors[status] }} className="text-xs">{status}</p>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {canCancel && (
          <button
            onClick={() => act({ id, action: "cancel" })}
            disabled={isLoading}
            className="cursor-pointer bg-red-100 text-red-700 hover:bg-red-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? "Cancelling…" : "Cancel leave"}
          </button>
        )}
        <button onClick={onView} className="cursor-pointer bg-indigo-100 text-indigo-700 hover:bg-indigo-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors">
          View details
        </button>
      </div>
    </div>
  );
};

export default LeaveCard;

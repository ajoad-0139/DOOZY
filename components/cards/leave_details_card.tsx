'use client'

import { useState } from "react";
import { X } from "lucide-react";
import { useActOnLeaveMutation } from "@/redux/features/api/leave_api";
import { leaveStatusColors, leaveTitle, formatLeaveDates } from "@/lib/leave";
import type { LeaveRequest } from "@/types/leave";

type Props = { leave: LeaveRequest; isApproval: boolean; onClose: () => void };

const buttonClass = "cursor-pointer text-xs font-semibold text-white px-4 py-2 rounded-lg shadow-sm disabled:opacity-60 disabled:cursor-not-allowed";

const LeaveDetailsCard = ({ leave, isApproval, onClose }: Props) => {
  const [comment, setComment] = useState("");
  const [act, { isLoading }] = useActOnLeaveMutation();
  const run = (action: "approve" | "reject") => act({ id: leave.id, action, comment: comment.trim() });

  const rows = [
    ["Dates", formatLeaveDates(leave)],
    ["Days counted", leave.totalDays],
    ["Reason", leave.reason],
    ["Manager comment", leave.decisionComment],
  ];

  return (
    <div className="w-full h-full overflow-y-auto bg-[#f3efe3] rounded-lg relative py-2 px-4">
      <button onClick={onClose} aria-label="Close details" className="absolute top-2 right-2 cursor-pointer">
        <X className="text-red-600 size-7" />
      </button>
      <h2 className="pr-10 text-xl text-gray-800/90 wrap-break-word">{leaveTitle(leave, isApproval)}</h2>
      <p style={{ color: leaveStatusColors[leave.status] }} className="text-xs mt-1">{leave.status}</p>
      <div className="w-full h-px my-3 bg-gray-600/20" />

      <dl className="flex flex-col gap-3">
        {rows.filter(([, value]) => value !== "").map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm font-semibold text-gray-500">{label}</dt>
            <dd className="text-xs text-gray-700 whitespace-pre-wrap wrap-break-word">{value}</dd>
          </div>
        ))}
      </dl>

      {leave.hasAttachment && (
        <a href={`${process.env.NEXT_PUBLIC_DOOZY_API_BASE_URL}/leaves/${leave.id}/attachment`} className="inline-block mt-3 text-xs text-indigo-700 hover:underline">
          Download attachment
        </a>
      )}

      {isApproval && (
        <div className="mt-4 flex flex-col gap-2">
          <textarea
            aria-label="Comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={500}
            rows={3}
            placeholder="Comment (required to reject)"
            className="w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500"
          />
          <div className="flex gap-2">
            <button onClick={() => run("approve")} disabled={isLoading} className={`${buttonClass} bg-green-600 hover:bg-green-700`}>Approve</button>
            <button onClick={() => run("reject")} disabled={isLoading || !comment.trim()} className={`${buttonClass} bg-red-600 hover:bg-red-700`}>Reject</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveDetailsCard;

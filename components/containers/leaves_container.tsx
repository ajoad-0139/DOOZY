
'use client'

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import LeaveCard from "../cards/leave_card";
import LeaveDetailsCard from "../cards/leave_details_card";
import LeaveBalances from "../others/leave_balances";
import { GenericSkeleton } from "../skeletons/task_skeleton";
import { getErrorMessage, useAppDispatch } from "@/redux/lib/hooks";
import { toggleIsOpenLeaveModal } from "@/redux/features/utils";
import { useGetLeaveApprovalsQuery, useGetLeaveBalancesQuery, useGetLeavesQuery } from "@/redux/features/api/leave_api";
import type { LeaveStatus } from "@/types/leave";

const LeavesContainer = () => {
  const dispatch = useAppDispatch();
  const [tab, setTab] = useState<"mine" | "approvals">("mine");
  const [status, setStatus] = useState<LeaveStatus | "">("");

  const [showBalances, setShowBalances] = useState(false);
  const [viewedId, setViewedId] = useState<string | null>(null);

  const balanceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (balanceRef.current && !balanceRef.current.contains(event.target as Node)) {
        setShowBalances(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowBalances(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const options = { refetchOnMountOrArgChange: true };
  const { data: balances = [] } = useGetLeaveBalancesQuery(undefined, options);
  const mine = useGetLeavesQuery({ status: status || undefined }, options);
  const approvals = useGetLeaveApprovalsQuery(undefined, options);

  const { data: leaves = [], isLoading, error, refetch } = tab === "mine" ? mine : approvals;
  const waiting = approvals.data?.length ?? 0;

  const isApproval = tab === "approvals";
  const viewed = leaves.find((leave) => leave.id === viewedId);

  const tabClass = (active: boolean) =>
    `h-10 px-3 relative rounded-md border text-xs cursor-pointer ${active ? "border-green-900 bg-green-900 text-[#f5f0e2]" : "border-gray-700/40 bg-white text-gray-800/80 hover:bg-gray-50"}`;

  return (
    <div
      className={`grid w-full h-full min-h-0 grid-rows-[minmax(0,1fr)] grid-cols-1 gap-4 duration-300 ease-in-out motion-reduce:transition-none ${
        viewed ? "lg:grid-cols-[1fr_1fr]" : "lg:grid-cols-[1fr_0fr]"
      }`}
    >
      <div className="min-w-0 min-h-0 flex justify-center">
        <div className={`w-full h-full min-h-0 flex flex-col gap-4 duration-300 ease-in-out motion-reduce:transition-none ${viewed ? "max-w-full" : "lg:max-w-[60%]"}`}>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button onClick={() => setTab("mine")} className={tabClass(tab === "mine")}>
              My leaves
            </button>

            <button onClick={() => setTab("approvals")} className={tabClass(tab === "approvals")}>
              Approvals{waiting > 0 && ` (${waiting})`}
            </button>

            {tab === "mine" && (
              <div className="relative">
                <select
                  aria-label="Filter by status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as LeaveStatus | "")}
                  className="appearance-none text-xs text-gray-800/60 rounded-md border border-gray-700/40 px-3 pr-9 h-10 bg-white cursor-pointer outline-none"
                >
                  <option value="">All statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            )}

            {/* Leave balances dropdown */}
            <div ref={balanceRef} className="relative">
              <button
                onClick={() => setShowBalances((show) => !show)}
                aria-expanded={showBalances}
                aria-controls="leave-balances"
                className={`${tabClass(showBalances)} flex items-center gap-2`}
              >
                {showBalances ? "Hide balances" : "Show balances"}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${showBalances ? "rotate-180" : ""}`}
                />
              </button>

              {showBalances && (
                <LeaveBalances balances={balances} />
              )}
            </div>

            <button
              onClick={() => dispatch(toggleIsOpenLeaveModal())}
              className="text-xs flex items-center gap-1 text-green-600 rounded-md border border-green-600 px-3 h-10 bg-white hover:text-green-700 hover:border-green-700 cursor-pointer"
            >
              <Plus className="size-4" />
              Apply leave
            </button>
          </div>

          {isLoading ? (
            <GenericSkeleton />
          ) : error ? (
            <div className="py-6 px-4 flex flex-col items-start gap-2 bg-[#f7f3e8] rounded-md shadow-sm">
              <p className="text-sm font-semibold text-gray-500">{getErrorMessage(error)}</p>
              <button
                onClick={() => refetch()}
                className="text-xs text-green-600 rounded-md border border-green-600 px-3 h-8 bg-white cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : leaves.length === 0 ? (
            <p className="py-6 text-center text-xs text-gray-700/50">
              {tab === "mine" ? "No leave requests found" : "Nothing is waiting for your approval"}
            </p>
          ) : (
            <div className="view-fade flex flex-col gap-4 pb-4">
              {leaves.map((leave) => (
                <LeaveCard
                  key={leave.id}
                  leave={leave}
                  isApproval={isApproval}
                  onView={() => setViewedId(leave.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        className={`min-w-0 min-h-0 overflow-hidden ${
          viewed ? "fixed inset-0 z-40 bg-[#FFFAF3] p-2 lg:relative lg:inset-auto lg:z-auto lg:h-full lg:bg-transparent lg:p-0" : "hidden lg:block"
        }`}
      >
        {viewed && (
          <LeaveDetailsCard
            key={viewed.id}
            leave={viewed}
            isApproval={isApproval}
            onClose={() => setViewedId(null)}
          />
        )}
      </div>
    </div>
  );
};

export default LeavesContainer;

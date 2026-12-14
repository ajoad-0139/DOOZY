
import type { LeaveBalance } from "@/types/leave";

const LeaveBalances = ({ balances }: { balances: LeaveBalance[] }) => (
  <div
    id="leave-balances"
    role="region"
    aria-label="Leave balances"
    className="
      view-fade
      fixed left-1/2 top-20 -translate-x-1/2
      z-50
      w-[calc(100vw-2rem)] max-w-[22rem]
      max-h-[calc(100dvh-7rem)]
      overflow-y-auto
      thin-scroll
      rounded-lg border border-gray-700/20
      bg-[#f7f4ed] shadow-xl

      sm:absolute sm:left-auto sm:right-0 sm:top-12
      sm:w-[22rem] sm:max-h-[min(70vh,28rem)]
      sm:translate-x-0
    "
  >
    <div className="px-4 py-3 border-b border-gray-700/10">
      <p className="text-sm font-semibold text-gray-800">Leave balances</p>
      <p className="text-[11px] text-gray-500 mt-0.5">Your current leave availability</p>
    </div>

    {balances.length === 0 ? (
      <p className="py-6 text-center text-xs text-gray-500">
        No balances to show
      </p>
    ) : (
      <ul className="divide-y divide-gray-700/10 px-4">
        {balances.map(({ leaveType, used, pending, remaining }) => {
          const total = remaining === null ? 0 : remaining + used + pending;
          const usedWidth = total > 0 ? Math.min((used / total) * 100, 100) : 0;
          const pendingWidth = total > 0 ? Math.min((pending / total) * 100, 100 - usedWidth) : 0;

          return (
            <li key={leaveType.id} className="py-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {leaveType.name}
                </p>

                <p className="text-xs text-gray-500 whitespace-nowrap tabular-nums">
                  <span className="text-base font-semibold text-gray-800">
                    {remaining ?? "No limit"}
                  </span>
                  {remaining !== null && " days left"}
                </p>
              </div>

              {remaining !== null && total > 0 && (
                <div className="flex h-1.5 overflow-hidden rounded-full bg-gray-200 mt-3">
                  <div
                    className="bg-green-700 transition-all"
                    style={{ width: `${usedWidth}%` }}
                  />
                  <div
                    className="bg-amber-400 transition-all"
                    style={{ width: `${pendingWidth}%` }}
                  />
                </div>
              )}

              <div className="flex items-center justify-between gap-2 mt-2 text-[10px] text-gray-500">
                <span>
                  <span className="inline-block size-1.5 rounded-full bg-green-700 mr-1" />
                  {used} used
                </span>
                <span>
                  <span className="inline-block size-1.5 rounded-full bg-amber-400 mr-1" />
                  {pending} pending
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    )}
  </div>
);

export default LeaveBalances;

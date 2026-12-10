'use client'

import { useState } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import type { TaskListFilters } from "@/types/task";
import { useAppDispatch } from "@/redux/lib/hooks";
import { setTaskFilters } from "@/redux/features/tasks";
import { useRouter } from "next/navigation";

const TaskFilters = ({ filters }: { filters: TaskListFilters }) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<TaskListFilters>(filters);
  const dispatch = useAppDispatch();

  const patch = (changes: Partial<TaskListFilters>) =>
    setDraft((d) => ({ ...d, ...changes }));

  const toggle = () => {
    if (!open) setDraft(filters); // start from the currently applied filters
    setOpen(!open);
  };

  const router = useRouter()

  const apply = () => {
    dispatch(setTaskFilters(draft)); // one dispatch, one request
    setOpen(false);
  };

  const reset = () => {
    const cleared: Partial<TaskListFilters> = {
      sortBy: "latest",
      priority: undefined,
      status: undefined,
      startDate: undefined,
      endDate: undefined,
      today: undefined,
      missed: undefined,
    };
    setDraft((d) => ({ ...d, ...cleared }));
    dispatch(setTaskFilters(cleared));
    setOpen(false);
  };
  const sortBy = draft.sortBy ?? "latest";
  const priority = draft.priority ?? "all";
  const status = draft.status ?? "all";
  const fromDate = draft.startDate ?? "";
  const toDate = draft.endDate ?? "";

  const fieldClass =
    "w-full appearance-none text-xs text-gray-800/70 rounded-md border border-gray-700/30 px-3 h-10 bg-white outline-none focus:border-blue-500";
  const labelClass = "block text-xs font-medium text-gray-800 mb-1.5";

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={toggle}
        className="flex items-center gap-2 h-10 px-3 rounded-md border border-gray-700/30 bg-white text-xs text-gray-800/80 hover:bg-gray-50"
      >
        <SlidersHorizontal className="h-4 w-4 text-gray-500" />
        Filter
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />

          <div className="absolute right-0 top-full mt-2 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-lg border border-gray-700/20 bg-white p-4 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-800">Filter tasks</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded text-gray-500 hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className={labelClass}>Sort by</label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) =>
                    patch({ sortBy: e.target.value as "latest" | "oldest" })
                  }
                  className={fieldClass}
                >
                  <option value="latest">Latest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className={labelClass}>Date range</label>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={fromDate}
                  max={toDate || undefined}
                  onChange={(e) => patch({ startDate: e.target.value || undefined })}
                  className={fieldClass}
                />
                <span className="text-xs text-gray-400">to</span>
                <input
                  type="date"
                  value={toDate}
                  min={fromDate || undefined}
                  onChange={(e) => patch({ endDate: e.target.value || undefined })}
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Priority</label>
              <div className="relative">
                <select
                  value={priority}
                  onChange={(e) =>
                    patch({
                      priority:
                        e.target.value === "all"
                          ? undefined
                          : (e.target.value as TaskListFilters["priority"]),
                    })
                  }
                  className={fieldClass}
                >
                  <option value="all">All priorities</option>
                  <option value="high">High priority</option>
                  <option value="medium">Medium priority</option>
                  <option value="low">Low priority</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className={labelClass}>Status</label>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) =>
                    patch({
                      status:
                        e.target.value === "all"
                          ? undefined
                          : (e.target.value as TaskListFilters["status"]),
                    })
                  }
                  className={fieldClass}
                >
                  <option value="all">All tasks</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!draft.today}
                  onChange={(e) =>
                    patch({
                      today: e.target.checked || undefined,
                      missed: undefined, // only one at a time
                    })
                  }
                  className="size-4 accent-green-600 cursor-pointer"
                />
                Today's tasks only
              </label>

              <label className="flex items-center gap-2 text-xs text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!draft.missed}
                  onChange={(e) =>
                    patch({
                      missed: e.target.checked || undefined,
                      today: undefined, // only one at a time
                    })
                  }
                  className="size-4 accent-green-600 cursor-pointer"
                />
                Missed tasks only
              </label>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={reset}
                className="h-9 px-3 rounded-md text-xs text-gray-700 hover:bg-gray-100"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={apply}
                className="h-9 px-3 rounded-md text-xs text-green-600 hover:bg-gray-100"
              >
                Apply Filter
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskFilters;
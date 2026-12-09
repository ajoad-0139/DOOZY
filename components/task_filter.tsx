
'use client'

import { useState } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { TaskListFilters } from "@/types/task";
import { useAppDispatch } from "@/redux/lib/hooks";
import { setTaskFilters } from "@/redux/features/tasks";

const TaskFilters = ({filters}:{filters:TaskListFilters}) => {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();

  const sortBy = filters.sortBy ?? "latest";
  const priority = filters.priority ?? "all";
  const status = filters.status ?? "all";
  const fromDate = filters.startDate ?? "";
  const toDate = filters.endDate ?? "";

  const reset = () => {
    dispatch(setTaskFilters({
      sortBy: "latest",
      priority: undefined,
      status: undefined,
      startDate: undefined,
      endDate: undefined,
    }));
  };

  const applyFilter = () => {
    setOpen(false);
  };

  const fieldClass ="w-full appearance-none text-xs text-gray-800/70 rounded-md border border-gray-700/30 px-3 h-10 bg-white outline-none focus:border-blue-500";
  const labelClass = "block text-xs font-medium text-gray-800 mb-1.5";

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen(!open)}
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
              <button type="button" onClick={() => setOpen(false)} className="p-1 rounded text-gray-500 hover:bg-gray-100">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className={labelClass}>Sort by</label>
              <div className="relative">
                <select value={sortBy} onChange={(e) => dispatch(setTaskFilters({ sortBy: e.target.value as "latest" | "oldest" }))} className={fieldClass}>
                  <option value="latest">Latest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className={labelClass}>Date range</label>
              <div className="flex items-center gap-2">
                <input type="date" value={fromDate} onChange={(e) => dispatch(setTaskFilters({ startDate: e.target.value || undefined }))} className={fieldClass} />
                <span className="text-xs text-gray-400">to</span>
                <input type="date" value={toDate} onChange={(e) => dispatch(setTaskFilters({ endDate: e.target.value || undefined }))} className={fieldClass} />
              </div>
            </div>

            <div>
              <label className={labelClass}>Priority</label>
              <div className="relative">
                <select value={priority} onChange={(e) => dispatch(setTaskFilters({ priority: e.target.value === "all" ? undefined : e.target.value as TaskListFilters["priority"] }))} className={fieldClass}>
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
                <select value={status} onChange={(e) => dispatch(setTaskFilters({ status: e.target.value === "all" ? undefined : e.target.value as TaskListFilters["status"] }))} className={fieldClass}>
                  <option value="all">All tasks</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div className="flex justify-end">
              <button type="button" onClick={applyFilter} className="h-9 px-3 rounded-md text-xs text-gray-700 hover:bg-gray-100">
                Apply Filter
              </button>
              <button type="button" onClick={reset} className="h-9 px-3 rounded-md text-xs text-gray-700 hover:bg-gray-100">
                Reset
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskFilters;

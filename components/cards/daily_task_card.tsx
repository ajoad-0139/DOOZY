'use client'

import { defaultEventColor, taskColors } from "@/assets/color_pallete";
import { useEffect, useState } from "react";
import { taskType } from "@/types/task";
import { getErrorMessage, useAppDispatch, useAppSelector } from "@/redux/lib/hooks";
import { currentViewedTask, setViewedTask } from "@/redux/features/tasks";
import { useUpdateTaskMutation } from "@/redux/features/api/task_api";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

const time = (value: Date) =>
  value.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

const DailyTaskCard = ({ task }: { task: taskType }) => {
  const { id, title, priority, status, startDate, endDate } = task;
  const priorityColor = taskColors.get(priority) ?? defaultEventColor;
  const start = new Date(startDate);
  const end = new Date(endDate);

  // `now` is only needed for the "missed" label, so it's set after mount
  const [now, setNow] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const dispatch = useAppDispatch();
  const viewedTask = useAppSelector(currentViewedTask);
  const [updateTask, { isLoading: isSaving }] = useUpdateTaskMutation();

  useEffect(() => {
    setNow(new Date());
  }, []);

  // false on the first render, so server and client HTML match
  const isMissed = now !== null && now > end && status !== "completed";

  const handleMarkDone = async () => {
    setError(null);
    try {
      const updated = await updateTask({
        id,
        changes: { status: "completed" },
      }).unwrap();

      // keep the preview panel in sync if this task is open there
      if (viewedTask?.id === id) {
        dispatch(setViewedTask(updated));
      }
    } catch (err) {
      setError(getErrorMessage(err as FetchBaseQueryError | SerializedError));
    }
  };

  return (
    <div className="w-full bg-[#f3efe3] flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between px-4 py-2 rounded-md shadow-md hover:shadow-lg">
      <div className="flex min-w-0 flex-1 flex-col items-start justify-start">
        <div className="text-sm text-blue-600">
          {time(start)}–{time(end)}
        </div>
        <h3 className="w-full truncate text-sm font-semibold text-gray-500 mb-px">
          {title}
        </h3>
        <div className="flex flex-wrap items-center gap-y-1 mt-0.5">
          <p style={{ color: priorityColor.text }} className="text-xs">
            {priority}
          </p>
          {isMissed && (
            <>
              <div className="w-px h-3 mx-2 bg-gray-600" />
              <p className="text-xs text-red-500">missed</p>
            </>
          )}
        </div>

        {error && <p className="mt-1 text-[10px] text-red-500">{error}</p>}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {status !== "completed" && (
          <button
            onClick={handleMarkDone}
            disabled={isSaving}
            className="bg-green-100 cursor-pointer flex gap-1 items-center text-gray-700 hover:bg-green-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span>{isSaving ? "Saving…" : "Mark as done"}</span>
          </button>
        )}
        <button
          onClick={() => dispatch(setViewedTask(task))}
          className="bg-indigo-100 cursor-pointer flex items-center gap-1 text-indigo-700 hover:bg-indigo-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors"
        >
          <span>View task</span>
        </button>
      </div>
    </div>
  );
};

export default DailyTaskCard;
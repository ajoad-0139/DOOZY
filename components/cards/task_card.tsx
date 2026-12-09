'use client'

import { defaultEventColor, taskColors } from "@/assets/color_pallete";
import { formatTaskDate } from "@/lib/utils";
import { useEffect, useState } from "react";
import { taskType } from "@/types/task";
import { getErrorMessage, useAppDispatch, useAppSelector } from "@/redux/lib/hooks";
import { currentViewedTask, setViewedTask } from "@/redux/features/tasks";
import { useUpdateTaskMutation } from "@/redux/features/api/task_api";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

const TaskCard = ({ task }: { task: taskType }) => {
  const { id, title, description, priority, status, startDate, endDate } = task;
  const priorityColor = taskColors.get(priority) ?? defaultEventColor;
  const statusColor = taskColors.get(status) ?? defaultEventColor;

  const [now, setNow] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const dispatch = useAppDispatch();
  const viewedTask = useAppSelector(currentViewedTask);
  const [updateTask, { isLoading: isSaving }] = useUpdateTaskMutation();

  useEffect(() => {
    setNow(new Date());
  }, []);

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
        <h3 className="w-full truncate text-sm font-semibold text-gray-500 mb-px">
          {title}
        </h3>
        <p className="w-full line-clamp-1 text-xs text-gray-500">{description}</p>

        <div className="flex flex-wrap items-center gap-y-1 mt-0.5">
          <p className="text-xs text-red-500">
            Due on :{" "}
            <span className="inline-block min-w-16 text-gray-500">
              {now ? formatTaskDate(endDate, now) : ""}
            </span>
          </p>
          <div className="w-px h-3 mx-2 bg-gray-600" />
          <p style={{ color: priorityColor.text }} className="text-xs">{priority}</p>
          <div className="w-px h-3 mx-2 bg-gray-600" />
          <p style={{ color: statusColor.text }} className="text-xs">{status}</p>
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

export default TaskCard;
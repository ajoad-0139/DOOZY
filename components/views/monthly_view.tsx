'use client'

import type { TaskViewProps } from "@/types/task";
import { useAppDispatch } from "@/redux/lib/hooks";
import { setViewedTask } from "@/redux/features/tasks";
import { memo, useMemo, useRef } from "react";

const MAX_VISIBLE = 3; // tasks shown per day before "+N more"

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

// priority -> chip colour (unknown priorities fall back to blue)
const chipColors: Record<string, string> = {
  high: "bg-pink-100 hover:bg-pink-200",
  low: "bg-blue-100 hover:bg-blue-200",
  medium: "bg-teal-100 hover:bg-teal-200",
};

const MonthlyView = ({ tasks }: TaskViewProps) => {
  const dispatch = useAppDispatch();


  

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  // // first and last day of the current month
  // const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  // const lastOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);


  // // grid starts on the Sunday before (or on) the 1st and fills whole weeks
  // const weekCount = Math.ceil((firstOfMonth.getDay() + lastOfMonth.getDate()) / 7);
  const days = useMemo(() => {
    // parse and sort once, not once per cell
    const parsed = tasks
      .map((task) => ({
        task,
        start: new Date(task.startDate).getTime(),
        end: new Date(task.endDate).getTime(),
      }))
      .sort((a, b) => a.start - b.start);

    const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    const weekCount = Math.ceil((firstOfMonth.getDay() + lastOfMonth.getDate()) / 7);

    return Array.from({ length: weekCount * 7 }, (_, i) => {
      const date = new Date(firstOfMonth);
      date.setDate(1 - firstOfMonth.getDay() + i);

      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1); // DST-safe

      const dayStart = date.getTime();
      const dayEnd = nextDay.getTime();

      return {
        date,
        tasks: parsed
          .filter((p) => p.start < dayEnd && p.end > dayStart)
          .map((p) => p.task),
      };
    });
  }, [tasks, today]);
  
  return (
    <div className="w-full min-w-160 text-gray-900 p-8 relative">
      {/* Weekday header */}
      <div className="absolute z-10 top-0">
        <h2 className="text-gray-800">{months[today.getMonth()]}</h2>
      </div>
      <div className="sticky top-0 z-10 grid grid-cols-7 bg-[#f3efe3] border-b border-gray-300">
        {weekdays.map((day) => (
          <div key={day} className="py-2 text-center text-xs text-gray-500">
            {day}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 border-l border-gray-300">
        {days.map(({ date, tasks }) => {
          const isToday = date.getTime() === today.getTime();
          const isCurrentMonth = date.getMonth() === today.getMonth();
          const hidden = tasks.length - MAX_VISIBLE;

          return (
            <div
              key={date.toISOString()}
              className={`min-h-28 min-w-0 border-r border-b border-gray-300 p-1 ${
                isCurrentMonth ? "" : "bg-black/3 opacity-50"
              }`}
            >
              {/* Date */}
              <div className="mb-1 flex justify-start">
                <span
                  className={`flex size-6 items-center justify-center rounded-full text-xs ${
                    isToday ? "bg-blue-500 font-semibold text-white" : "text-gray-500"
                  }`}
                >
                  {date.getDate()}
                </span>
              </div>

              {/* Tasks */}
              <div className="flex flex-col gap-1">
                {tasks.slice(0, MAX_VISIBLE).map((task) => (
                  <button
                    key={task.id}
                    onClick={() => dispatch(setViewedTask(task))}
                    title={task.title}
                    className={`w-full cursor-pointer truncate rounded px-1.5 py-0.5 text-left text-xs text-gray-800 transition-colors ${
                      chipColors[String(task.priority)] ?? "bg-blue-100 hover:bg-blue-200"
                    }`}
                  >
                    {task.title}
                  </button>
                ))}

                {hidden > 0 && (
                  <p className="px-1.5 text-[10px] text-gray-500">+{hidden} more</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default memo(MonthlyView);
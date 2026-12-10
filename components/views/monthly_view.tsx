'use client'

import type { TaskViewProps } from "@/types/task";
import { useAppDispatch } from "@/redux/lib/hooks";
import { setViewedTask } from "@/redux/features/tasks";
import { memo, useMemo, useState } from "react";
import { MAX_VISIBLE, weekdays, months, chipColors, dotColors } from "@/lib/constants";

const MonthlyView = ({ tasks }: TaskViewProps) => {
  const dispatch = useAppDispatch();
  const [selected, setSelected] = useState<number | null>(null); 

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const days = useMemo(() => {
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
      nextDay.setDate(nextDay.getDate() + 1); 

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

  const selectedTasks = days.find((d) => d.date.getTime() === selected)?.tasks ?? [];

  return (
    <div className="w-full sm:min-w-160 text-gray-900 p-2 pt-8 sm:p-8 relative">
      <div className="absolute z-10 top-0">
        <h2 className="text-gray-800">{months[today.getMonth()]}</h2>
      </div>

      <div className="sticky top-0 z-10 grid grid-cols-7 bg-[#f3efe3] border-b border-gray-300">
        {weekdays.map((day) => (
          <div key={day} className="py-2 text-center text-[10px] sm:text-xs text-gray-500">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 border-l border-gray-300">
        {days.map(({ date, tasks }) => {
          const isToday = date.getTime() === today.getTime();
          const isCurrentMonth = date.getMonth() === today.getMonth();
          const isSelected = date.getTime() === selected;
          const hidden = tasks.length - MAX_VISIBLE;

          return (
            <div
              key={date.toISOString()}
              onClick={() => setSelected(date.getTime())}
              className={`min-h-14 sm:min-h-28 min-w-0 border-r border-b border-gray-300 p-1 cursor-pointer sm:cursor-default ${
                isCurrentMonth ? "" : "bg-black/3 opacity-50"
              } ${isSelected ? "ring-1 ring-inset ring-blue-400 sm:ring-0" : ""}`}
            >
              <div className="mb-1 flex justify-start">
                <span
                  className={`flex size-5 sm:size-6 items-center justify-center rounded-full text-[10px] sm:text-xs ${
                    isToday ? "bg-blue-500 font-semibold text-white" : "text-gray-500"
                  }`}
                >
                  {date.getDate()}
                </span>
              </div>

              <div className="flex flex-wrap gap-0.5 sm:hidden">
                {tasks.slice(0, 6).map((t) => (
                  <span
                    key={t.id}
                    className={`size-1.5 rounded-full ${dotColors[String(t.priority)] ?? "bg-blue-400"}`}
                  />
                ))}
              </div>

              <div className="hidden sm:flex flex-col gap-1">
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

      <div className="mt-4 flex flex-col gap-2 sm:hidden">
        {selected !== null &&
          (selectedTasks.length === 0 ? (
            <p className="text-xs text-gray-500">No tasks on this day.</p>
          ) : (
            selectedTasks.map((task) => (
              <button
                key={task.id}
                onClick={() => dispatch(setViewedTask(task))}
                className={`w-full truncate rounded px-3 py-2 text-left text-sm text-gray-800 ${
                  chipColors[String(task.priority)] ?? "bg-blue-100"
                }`}
              >
                {task.title}
              </button>
            ))
          ))}
      </div>
    </div>
  );
};

export default memo(MonthlyView);
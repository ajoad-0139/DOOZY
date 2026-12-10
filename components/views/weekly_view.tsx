'use client'

import { useMemo } from "react";
import { useAppDispatch } from "@/redux/lib/hooks";
import { setViewedTask } from "@/redux/features/tasks";
import type { TaskViewProps } from "@/types/task";
import { useMediaQuery } from "@/hooks/use_media_query";

const HOUR_HEIGHT = 48;
const HOURS = Array.from({ length: 24 }, (_, i) => i);

const WeeklyView = ({ tasks }: TaskViewProps) => {
    const dispatch = useAppDispatch();
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const isPhone = useMediaQuery("(max-width: 639px)");

    const days = useMemo(() => {
        const first = new Date(startOfToday);
        if (!isPhone) first.setDate(first.getDate() - first.getDay()); 
        return Array.from({ length: isPhone ? 3 : 7 }, (_, i) => {
            const day = new Date(first);
            day.setDate(day.getDate() + i);
            return day;
        });
    }, [startOfToday.getTime(), isPhone]);

    const gridCols = { gridTemplateColumns: `48px repeat(${days.length}, minmax(0, 1fr))` };

    return (
        <div className="w-full sm:min-w-160 text-gray-900">
            <div
                style={gridCols}
                className="sticky top-0 z-20 grid border-b border-gray-300 bg-[#f3efe3]"
            >
                <div />

                {days.map((day) => {
                    const isToday = day.toDateString() === startOfToday.toDateString();

                    return (
                        <div key={day.toISOString()} className="flex flex-col items-center gap-1 py-2">
                            <span className="text-xs text-gray-500">
                                {day.toLocaleDateString([], { weekday: "short" })}
                            </span>

                            <span className={`flex size-7 items-center justify-center rounded-full text-sm ${
                                isToday ? "bg-blue-500 font-semibold text-white" : "text-gray-800"
                            }`}>
                                {day.getDate()}
                            </span>
                        </div>
                    );
                })}
            </div>
            <div style={gridCols} className="grid">
                <div>
                    {HOURS.map((hour) => (
                        <div key={hour} style={{ height: HOUR_HEIGHT }} className="pr-2 text-right text-[11px] text-gray-400">
                            <span className="relative -top-2">
                                {hour === 0 ? "" : `${String(hour).padStart(2, "0")}:00`}
                            </span>
                        </div>
                    ))}
                </div>
                {days.map((day) => {
                    const nextDay = new Date(day);
                    nextDay.setDate(nextDay.getDate() + 1);

                    const isToday = day.toDateString() === startOfToday.toDateString();

                    const dayTasks = tasks.map((task) => {
                        const taskStart = new Date(task.startDate);
                        const taskEnd = new Date(task.endDate);

                        return {
                            task,
                            start: taskStart < day ? day : taskStart,
                            end: taskEnd > nextDay ? nextDay : taskEnd,
                            taskStart,
                            taskEnd
                        };
                    }).filter((item) => item.taskStart < nextDay && item.taskEnd > day);

                    return (
                        <div key={day.toISOString()} className={`relative border-l border-gray-300 ${isToday ? "bg-blue-50/40" : ""}`}>
                            {HOURS.map((hour) => (
                                <div key={hour} style={{ height: HOUR_HEIGHT }} className="border-b border-gray-200" />
                            ))}
                            {dayTasks.map(({ task, start, end }) => {
                                const top = ((start.getTime() - day.getTime()) / 3600000) * HOUR_HEIGHT;
                                const height = Math.max(((end.getTime() - start.getTime()) / 3600000) * HOUR_HEIGHT, 22);

                                const color = task.priority === "high"
                                    ? "bg-pink-100"
                                    : task.priority === "medium"
                                    ? "bg-teal-100"
                                    : "bg-blue-100";

                                return (
                                    <button
                                        key={task.id}
                                        onClick={() => dispatch(setViewedTask(task))}
                                        title={task.title}
                                        style={{ top, height }}
                                        className={`absolute inset-x-1 cursor-pointer overflow-hidden rounded-md px-2 py-1 text-left shadow-sm transition-shadow hover:z-10 hover:shadow-md ${color}`}
                                    >
                                        <p className="truncate text-xs font-medium text-gray-800">{task.title}</p>

                                        <p className="truncate text-[10px] text-gray-500">
                                            {start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}
                                            –
                                            {end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default WeeklyView;
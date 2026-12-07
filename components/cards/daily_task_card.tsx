'use client'

import { CheckCheck, Eye } from "lucide-react";
import { defaultEventColor, taskColors } from "@/assets/color_pallete";
import { formatTaskDate } from "@/lib/utils";
import { useEffect, useState } from "react";
import { taskType } from "@/types/task";
import { useAppDispatch } from "@/redux/lib/hooks";
import { setViewedTask } from "@/redux/features/tasks";




const DailyTaskCard = ({ task}: {task:taskType}) => {
    const {title, description, priority, status, startDate, endDate } = task
    const priorityColor = taskColors.get(priority) ?? defaultEventColor;
    const statusColor = taskColors.get(status) ?? defaultEventColor;
    const start = new Date(startDate);
    const end = new Date(endDate);


    const [now, setNow] = useState<Date | null>(null)

    const dispatch = useAppDispatch()
    const time = (value: Date) =>
        value.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
    useEffect(()=>{
      setNow(new Date())
    },[])
    if(!now) return <div className=""> loding...</div>
  return (
  <div  className="  w-full bg-[#f3efe3] flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between px-4 py-2 rounded-md shadow-md hover:shadow-lg">
    <div className="flex min-w-0 flex-1 flex-col items-start justify-start">
      <div className="text-sm text-blue-600">
        {time(start)}–{time(end)}
      </div>
      <h3 className="w-full truncate text-sm font-semibold text-gray-500 mb-px">
        {title}
      </h3>
      <div className="flex flex-wrap items-center gap-y-1 mt-0.5">
        <p style={{ color: priorityColor.text }} className="text-xs">{priority}</p>
           {now > end && status!== "completed" ? (
            <>
                <div className="w-px h-3 mx-2 bg-gray-600" />
                <p className="text-xs text-red-500">
                {"missed"}
                </p>
            </>
            ) : null}
        </div>
    </div>

    <div className="flex shrink-0 flex-wrap items-center gap-2">
      {
        status !=="completed" && <button className="bg-green-100 cursor-pointer flex gap-1 items-center text-gray-700 hover:bg-green-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors">
            <span>Mark as done</span>
        </button>
      }
      <button onClick={()=>dispatch(setViewedTask(task))} className="bg-indigo-100 cursor-pointer flex items-center gap-1 text-indigo-700 hover:bg-indigo-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors">
        <span>View task</span>
      </button>
    </div>
  </div>
);
};

export default DailyTaskCard;
'use client'

import { CalendarDays, Clock, ArrowRight, Flag, CircleDot, AlertCircle, Check, CheckCheck, Eye } from "lucide-react";
import { defaultEventColor, taskColors } from "@/assets/color_pallete";
import { formatTaskDate } from "@/lib/utils";
import { useEffect, useState } from "react";

export type Task = {
  id: string | number;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "upcoming" | "missed";
  startDate: string; 
  endDate: string;   
};



const TaskCard = ({ title, description, priority, status, startDate, endDate }: Task) => {
    const priorityColor = taskColors.get(priority) ?? defaultEventColor;
    const statusColor = taskColors.get(status) ?? defaultEventColor;
    const [now, setNow] = useState<Date | null>(null)
    useEffect(()=>{
      setNow(new Date())
    },[])
    if(!now) return <div className=""> loding...</div>
  return (
  <div className="w-full bg-[#f3efe3] flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between px-4 py-2 rounded-md shadow-md hover:shadow-lg">
    <div className="flex min-w-0 flex-1 flex-col items-start justify-start">
      <h3 className="w-full truncate text-sm font-semibold text-gray-500 mb-px">
        {title}
      </h3>
      <p className="w-full line-clamp-1 text-xs text-gray-500">{description}</p>

      <div className="flex flex-wrap items-center gap-y-1 mt-0.5">
        <p className="text-xs text-red-500">
          Due on : <span className="text-gray-500">{formatTaskDate(endDate, now)}</span>
        </p>
        <div className="w-px h-3 mx-2 bg-gray-600" />
        <p style={{ color: priorityColor.text }} className="text-xs">{priority}</p>
        <div className="w-px h-3 mx-2 bg-gray-600" />
        <p style={{ color: statusColor.text }} className="text-xs">{status}</p>
      </div>
    </div>

    <div className="flex shrink-0 flex-wrap items-center gap-2">
      <button className="bg-green-100 cursor-pointer flex gap-1 items-center text-gray-700 hover:bg-green-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors">
        <CheckCheck className="size-4" />
        <span>Mark as done</span>
      </button>
      <button className="bg-indigo-100 cursor-pointer flex items-center gap-1 text-indigo-700 hover:bg-indigo-200 text-[10px] font-semibold px-3 py-1.5 rounded-full transition-colors">
        <Eye className="size-4" />
        <span>View task</span>
      </button>
    </div>
  </div>
);
};

export default TaskCard;
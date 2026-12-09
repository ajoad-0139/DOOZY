'use client'
import { ChevronDown, Plus, Search } from "lucide-react"
import TaskFilters from "../task_filter"
import TaskCard from "../cards/task_card"
import TaskPreviewContainer from "./task_preview_container";
import { getErrorMessage, useAppDispatch, useAppSelector } from "@/redux/lib/hooks";
import { currentTaskFilters, currentViewedTask, setTaskFilters } from "@/redux/features/tasks";
import { dummyTasks } from "@/data/dummy";
import GenericView from "../views/generic_view";
import { currentSelectedView, setSelectedView, toggleIsOpenTaskModal } from "@/redux/features/utils";
import DailyView from "../views/daily_view";
import WeeklyView from "../views/weekly_view";
import MonthlyView from "../views/monthly_view";
import { useEffect, type ComponentType } from "react";
import type { TaskViewProps } from "@/types/task";
import { useGetTasksQuery } from "@/redux/features/api/task_api";

const taskViews = new Map<string, ComponentType<TaskViewProps>>([
  ["daily", DailyView],
  ["weekly", WeeklyView],
  ["monthly", MonthlyView],
  ["generic", GenericView],
]);

const TasksContainer = ({slug}:{slug?:string}) => {
  const isOpen = !!useAppSelector(currentViewedTask)
  const selectedView = useAppSelector(currentSelectedView);
  const ViewComponent = taskViews.get(selectedView ?? "generic") ?? GenericView;
  const taskFilters = useAppSelector(currentTaskFilters)

  const dispatch = useAppDispatch()

  useEffect(()=>{
    if(slug==='work' || slug==='personal' || slug==='hobby') {
      dispatch(setTaskFilters({category:slug}))
    }
  },[slug])

  const { data: tasks = [], isLoading, isFetching, error, refetch } =
  useGetTasksQuery(taskFilters);

  if (isLoading) return <p>Loading…</p>;
  if (error) return <p>{getErrorMessage(error)} <button onClick={refetch}>Retry</button></p>;
  console.log(tasks, "tasks")
  return (
    <div
      className="grid w-full h-full min-h-0 grid-rows-[minmax(0,1fr)] gap-4 transition-[grid-template-columns] duration-300 ease-in-out motion-reduce:transition-none"
      style={{ gridTemplateColumns: isOpen ? "1fr 1fr" : "1fr 0fr" }}
    >
      {/* Left column */}
      <div className="min-w-0 min-h-0 flex justify-center">
        <div
            className={`w-full h-full min-h-0 flex flex-col items-start justify-start transition-[max-width] duration-300 ease-in-out motion-reduce:transition-none ${
              isOpen ? "max-w-full" : "max-w-[60%]"
            }`}
          >
          <div className="flex w-full shrink-0 items-center justify-center gap-2 pb-4">
            <div className="max-w-[50%] flex-1 flex h-10 bg-white items-center border border-gray-700/40 px-2 py-px pl-4 rounded-md">
                <input type="text" placeholder="Find your task" className=" flex-1 h-full text-gray-800/80 text-xs outline-none"/>
                <Search className="text-gray-700/50"/>
            </div>
            <div className="relative">
                  <select onChange={(e)=>dispatch(setSelectedView(e.target.value))} className="appearance-none text-xs text-gray-800/60 rounded-md border border-gray-700/40 px-3 pr-9 h-10 bg-white cursor-pointer outline-none">
                      <option value="generic">Reset view</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                  </select>
                  <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"/>
              </div>
              <TaskFilters filters={taskFilters} />
              <button onClick={()=>dispatch(toggleIsOpenTaskModal())} className="text-xs flex items-center justify-center gap-1 text-green-600 rounded-md border border-green-600 px-3 hover:text-green-700 hover:border-green-700  h-10 bg-white cursor-pointer outline-none">
                  <Plus className="size-4"/>
                  <p>Add Task</p>
              </button>
          </div>

          <div className=" thin-scroll view-fade  w-full flex-1 min-h-0 overflow-y-auto px-2 pl-4">
            <ViewComponent tasks={tasks} />
          </div>
        </div>
      </div>

      {/* Right column */}
      <TaskPreviewContainer />
    </div>
  )
}

export default TasksContainer
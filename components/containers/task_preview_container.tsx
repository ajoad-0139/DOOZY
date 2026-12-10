'use client'

import { useState } from "react"
import { currentViewedTask } from "@/redux/features/tasks"
import { useAppSelector } from "@/redux/lib/hooks"
import TaskPreviewCard from "../cards/task_preview_card"

const TaskPreviewContainer = () => {
  const viewedTask = useAppSelector(currentViewedTask)
  const [lastTask, setLastTask] = useState(viewedTask)
  
  if (viewedTask && viewedTask !== lastTask) setLastTask(viewedTask)

  const task = viewedTask ?? lastTask
  const isOpen = !!viewedTask

  return (
  <div
    aria-hidden={!isOpen}
    className={`min-w-0 overflow-hidden ${
      isOpen
        ? "fixed inset-0 z-40 bg-[#FFFAF3] p-2 lg:static lg:z-auto lg:bg-transparent lg:p-0"
        : "hidden lg:block"
    }`}
  >
    <div
      className={`h-full lg:min-w-96 transition-opacity duration-300 ease-in-out motion-reduce:transition-none ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {task && <TaskPreviewCard task={task} />}
    </div>
  </div>
)}
export default TaskPreviewContainer
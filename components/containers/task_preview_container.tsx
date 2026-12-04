'use client'

import { useState } from "react"
import { currentViewedTask } from "@/redux/features/tasks"
import { useAppSelector } from "@/redux/lib/hooks"
import TaskPreviewCard from "../cards/task_preview_card"

const TaskPreviewContainer = () => {
  const viewedTask = useAppSelector(currentViewedTask)

  // Keep the last task so the content stays visible while the panel closes
  const [lastTask, setLastTask] = useState(viewedTask)
  if (viewedTask && viewedTask !== lastTask) setLastTask(viewedTask)

  const task = viewedTask ?? lastTask
  const isOpen = !!viewedTask

  return (
    <div className="min-w-0 overflow-hidden" aria-hidden={!isOpen}>
      <div
        className={`h-full min-w-96  transition-opacity duration-300 ease-in-out motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {task && <TaskPreviewCard task = {task}/>}
      </div>
    </div>
  )
}

export default TaskPreviewContainer
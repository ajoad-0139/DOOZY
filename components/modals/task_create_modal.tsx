'use client'

import { useAppSelector } from "@/redux/lib/hooks"
import TaskCreateForm from "../forms/task_form"
import { currentIsOpenTaskModal } from "@/redux/features/utils"

const TaskCreateModal = () => {
    const isOpenTaskModal = useAppSelector(currentIsOpenTaskModal)
  return (
    <div className={!isOpenTaskModal?'hidden':'fixed inset-0 z-30 backdrop-blur-xs'}>
        <div className="w-full h-full bg-black/30 flex items-center justify-center">
            <div className="w-[45%] h-[80%] ">
                <TaskCreateForm/>
            </div>
        </div>
    </div>
  )
}

export default TaskCreateModal
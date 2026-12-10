'use client'

import { useAppSelector } from "@/redux/lib/hooks"
import TaskCreateForm from "../forms/task_form"
import { currentIsOpenTaskModal } from "@/redux/features/utils"

const TaskCreateModal = () => {
    
    const isOpenTaskModal = useAppSelector(currentIsOpenTaskModal)
    return (
        <div className={!isOpenTaskModal ? 'hidden' : 'fixed inset-0 z-60 backdrop-blur-xs'}>
            <div className="w-full h-full bg-black/30 flex items-center justify-center p-3 sm:p-6">
                <div className="w-full max-w-2xl h-[90dvh] sm:h-[80dvh]">
                <TaskCreateForm/>
            </div>
        </div>
    </div>
  )
}

export default TaskCreateModal
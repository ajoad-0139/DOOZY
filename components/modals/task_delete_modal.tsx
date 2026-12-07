'use client'

import { currentDeleteTaskId, resetDeleteTaskId } from "@/redux/features/tasks"
import { useAppDispatch, useAppSelector } from "@/redux/lib/hooks"
import { AlertTriangle, Trash, X } from "lucide-react"

const TaskDeleteModal = () => {
    const deleteTaskId = useAppSelector(currentDeleteTaskId)
    const dispatch = useAppDispatch()

    const handleCancel = ()=>{
        dispatch(resetDeleteTaskId())
    }
    const handleDelete = ()=>{

    }
  return (
    <div onClick={handleCancel} className={!deleteTaskId?'hidden':'fixed inset-0 z-30 backdrop-blur-xs'}>
        <div className="w-full h-full bg-black/30 flex items-center justify-center">
            <div className="w-[25%] h-[40%]">
                <div onClick={(e) => e.stopPropagation()} className="flex w-full max-w-sm flex-col items-center gap-4 rounded-lg border border-gray-700/20 bg-[#f3efe3] px-6 py-6 text-center shadow-sm">
                    <span className="flex size-12 items-center justify-center rounded-full bg-red-100">
                        <AlertTriangle className="size-6 text-red-600" />
                    </span>

                    <div className="space-y-1">
                        <p className="text-base font-medium text-gray-800">Are you sure?</p>
                        <p className="text-sm text-gray-600">
                        You&apos;re about to delete this task. This action can&apos;t be undone.
                        </p>
                    </div>

                    <div className="flex w-full gap-3">
                        <button  onClick={handleCancel}  className="h-10 flex-1 cursor-pointer rounded-md border border-gray-700/40 bg-white text-sm text-gray-800/80 hover:bg-gray-50">
                        Cancel
                        </button>
                        <button onClick={handleDelete} className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-red-600 text-sm font-medium text-white hover:bg-red-700">
                        <Trash className="size-4" />
                        Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TaskDeleteModal
'use client'

import { useState } from "react"
import { currentDeleteTaskId, currentViewedTask, resetDeleteTaskId, resetViewedTask } from "@/redux/features/tasks"
import { getErrorMessage, useAppDispatch, useAppSelector } from "@/redux/lib/hooks"
import { useDeleteTaskMutation } from "@/redux/features/api/task_api"
import { AlertTriangle, Trash } from "lucide-react"
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import type { SerializedError } from "@reduxjs/toolkit"

const TaskDeleteModal = () => {
    const deleteTaskId = useAppSelector(currentDeleteTaskId)
    const viewedTask = useAppSelector(currentViewedTask)
    const dispatch = useAppDispatch()

    const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation()
    const [error, setError] = useState<string | null>(null)

    const handleCancel = () => {
        if (isDeleting) return // don't allow closing mid-request
        setError(null)
        dispatch(resetDeleteTaskId())
    }

    const handleDelete = async () => {
        if (!deleteTaskId) return
        setError(null)

        try {
            await deleteTask(deleteTaskId).unwrap()

            // close the preview panel if it's showing the task we just deleted
            if (viewedTask?.id === deleteTaskId) {
                dispatch(resetViewedTask())
            }
            dispatch(resetDeleteTaskId())
        } catch (err) {
            setError(getErrorMessage(err as FetchBaseQueryError | SerializedError))
        }
    }

    return (
        <div onClick={handleCancel} className={!deleteTaskId ? 'hidden' : 'fixed inset-0 z-30 backdrop-blur-xs'}>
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

                        {error && <p className="text-xs text-red-500">{error}</p>}

                        <div className="flex w-full gap-3">
                            <button
                                onClick={handleCancel}
                                disabled={isDeleting}
                                className="h-10 flex-1 cursor-pointer rounded-md border border-gray-700/40 bg-white text-sm text-gray-800/80 hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-red-600 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                <Trash className="size-4" />
                                {isDeleting ? "Deleting…" : "Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TaskDeleteModal
'use client'

import { resetViewedTask, setDeleteTaskId, setViewedTask } from '@/redux/features/tasks'
import { getErrorMessage, useAppDispatch } from '@/redux/lib/hooks'
import { useUpdateTaskMutation } from '@/redux/features/api/task_api'
import { taskType } from '@/types/task'
import { defaultEventColor, taskColors } from '@/assets/color_pallete'
import { formatTaskDate } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { CalendarDays, CircleCheck, CircleDot, Clock, Edit3, Flag, Info, Star, Trash2, X } from 'lucide-react'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { SerializedError } from '@reduxjs/toolkit'

const getDuration = (start: string, end: string) => {
    const minutes = Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000)
    if (isNaN(minutes) || minutes <= 0) return "—"
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return [h && `${h}h`, m && `${m}m`].filter(Boolean).join(" ")
}

// <input type="datetime-local"> only accepts "YYYY-MM-DDTHH:mm" in local time
const toInputValue = (iso: string) => {
    const d = new Date(iso)
    if (isNaN(d.getTime())) return ""
    const pad = (n: number) => String(n).padStart(2, "0")
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const TaskPreviewCard = ({ task }: { task: taskType }) => {
    const { title, description, status, priority, startDate, endDate, id } = task
    const priorityColor = taskColors.get(priority) ?? defaultEventColor
    const statusColor = taskColors.get(status) ?? defaultEventColor

    const dispatch = useAppDispatch()
    const [updateTask, { isLoading: isSaving }] = useUpdateTaskMutation()

    const [now, setNow] = useState<Date | null>(null)
    const [isEdit, setIsEdit] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)
    const [form, setForm] = useState({
        title,
        description,
        priority,
        status,
        endDate: toInputValue(endDate),
    })

    const end = new Date(endDate)
    const isMissed = now !== null && now > end && status !== "completed"

    const resetForm = () =>
        setForm({ title, description, priority, status, endDate: toInputValue(endDate) })

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target
        setForm((f) => ({ ...f, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!form.endDate) {
            setError("Due date is required.")
            return
        }
        if (new Date(form.endDate) < new Date(startDate)) {
            setError("Due date can't be before the start date.")
            return
        }

        try {
            const updated = await updateTask({
                id,
                changes: {
                    title: form.title,
                    description: form.description,
                    priority: form.priority,
                    status: form.status,
                    endDate: new Date(form.endDate).toISOString(),
                },
            }).unwrap()

            dispatch(setViewedTask(updated)) // keep the preview in sync with the server response
            setIsEdit(false)
        } catch (err) {
            setError(getErrorMessage(err as FetchBaseQueryError | SerializedError)) // form stays open with the user's edits
        }
    }

    const handleMarkDone = async () => {
        setError(null)
        try {
            const updated = await updateTask({
                id,
                changes: { status: "completed" },
            }).unwrap()
            dispatch(setViewedTask(updated))
        } catch (err) {
            setError(getErrorMessage(err as FetchBaseQueryError | SerializedError))
        }
    }

    const handleCancel = () => {
        resetForm()
        setError(null)
        setIsEdit(false)
    }

    useEffect(() => {
        setNow(new Date())
    }, [])

    // when another task is opened (or this one is updated), load its values into the form
    useEffect(() => {
        resetForm()
        setError(null)
        setIsEdit(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [task])

    return (
        <div className='w-full h-full bg-[#f3efe3] flex flex-col items-start justify-start rounded-lg relative py-2 px-4'>
            <button onClick={() => dispatch(resetViewedTask())} className='absolute top-2 right-2 cursor-pointer'>
                <X className='text-red-600 size-7' />
            </button>

            {
                !isEdit ?
                <>
                    <h2 className='w-full pr-10 wrap-break-word text-xl text-gray-800/90 flex items-center'>
                        {title}
                        <button onClick={() => setIsEdit(true)} className='cursor-pointer'>
                            <Edit3 className='size-4 ml-2 text-green-600' />
                        </button>
                        <button onClick={() => dispatch(setDeleteTaskId(id))} className='cursor-pointer'>
                            <Trash2 className='size-4 ml-2 text-red-500' />
                        </button>
                    </h2>

                    <div className='flex flex-wrap items-center gap-y-1 mt-1'>
                        <div className='flex items-center gap-1'>
                            <Star style={{ color: priorityColor.text }} className='size-4' />
                            <p style={{ color: priorityColor.text }} className='text-xs'>{priority} priority</p>
                        </div>
                        <div className='w-px h-3 mx-2 bg-gray-600' />
                        <div className='flex items-center gap-1'>
                            <Info style={isMissed ? { color: "#fb2c36" } : { color: statusColor.text }} className='size-4' />
                            <p style={isMissed ? { color: "#fb2c36" } : { color: statusColor.text }} className='text-xs'>{isMissed ? "missed" : status}</p>
                        </div>
                    </div>

                    {
                        status !== 'completed' && (
                            <div className='w-full flex items-center justify-start gap-2 pt-3'>
                                <button
                                    onClick={handleMarkDone}
                                    disabled={isSaving}
                                    className="cursor-pointer flex items-center gap-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    <CircleCheck className="size-4" />
                                    <span>{isSaving ? "Saving…" : "Mark as done"}</span>
                                </button>
                            </div>
                        )
                    }

                    {error && <p className='pt-2 text-xs text-red-500'>{error}</p>}

                    <div className='w-full h-px my-3 bg-gray-600/20' />

                    <div className='w-full min-h-0 flex-1 overflow-y-auto thin-scroll flex flex-col gap-4 pr-1'>
                        <div className='flex flex-col items-start gap-1'>
                            <h3 className='text-sm font-semibold text-gray-500'>Description</h3>
                            <p className='w-full whitespace-pre-line wrap-break-word text-xs text-gray-500'>{description}</p>
                        </div>

                        <div className='grid grid-cols-2 gap-3'>
                            <div className='flex flex-col items-start gap-1'>
                                <div className='flex items-center gap-1 text-gray-500'>
                                    <CalendarDays className='size-4' />
                                    <h3 className='text-sm font-semibold'>Starts</h3>
                                </div>
                                <p className='text-xs text-gray-500'>{now ? formatTaskDate(startDate, now) : "\u00A0"}</p>
                            </div>

                            <div className='flex flex-col items-start gap-1'>
                                <div className='flex items-center gap-1 text-red-500'>
                                    <CalendarDays className='size-4' />
                                    <h3 className='text-sm font-semibold'>Due on</h3>
                                </div>
                                <p className='text-xs text-gray-500'>{now ? formatTaskDate(endDate, now) : "\u00A0"}</p>
                            </div>

                            <div className='flex flex-col items-start gap-1'>
                                <div className='flex items-center gap-1 text-gray-500'>
                                    <Clock className='size-4' />
                                    <h3 className='text-sm font-semibold'>Duration</h3>
                                </div>
                                <p className='text-xs text-gray-500'>{getDuration(startDate, endDate)}</p>
                            </div>

                            <div className='flex flex-col items-start gap-1'>
                                <div className='flex items-center gap-1 text-gray-500'>
                                    <Flag className='size-4' />
                                    <h3 className='text-sm font-semibold'>Priority</h3>
                                </div>
                                <p style={{ color: priorityColor.text }} className='text-xs'>{priority}</p>
                            </div>

                            <div className='flex flex-col items-start gap-1'>
                                <div className='flex items-center gap-1 text-gray-500'>
                                    <CircleDot className='size-4' />
                                    <h3 className='text-sm font-semibold'>Status</h3>
                                </div>
                                <p style={{ color: statusColor.text }} className='text-xs'>{status}</p>
                            </div>
                        </div>
                    </div>
                </>
                :
                <form onSubmit={handleSubmit} className='w-full min-h-0 flex-1 overflow-y-auto flex flex-col gap-4 pr-1 pt-1'>
                    {/* Title */}
                    <div>
                        <label htmlFor='title' className='block text-sm font-semibold text-gray-500 mb-1'>Title</label>
                        <input
                            id='title'
                            name='title'
                            value={form.title}
                            onChange={handleChange}
                            required
                            className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500'
                            placeholder='e.g. Design review with the team'
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label htmlFor='description' className='block text-sm font-semibold text-gray-500 mb-1'>Description</label>
                        <textarea
                            id='description'
                            name='description'
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                            className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500'
                            placeholder='Write something about this task'
                        />
                    </div>

                    {/* Priority + Status */}
                    <div className='grid grid-cols-2 gap-3'>
                        <div>
                            <label htmlFor='priority' className='block text-sm font-semibold text-gray-500 mb-1'>Priority</label>
                            <select
                                id='priority'
                                name='priority'
                                value={form.priority}
                                onChange={handleChange}
                                className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500 cursor-pointer'
                            >
                                <option value='high'>high</option>
                                <option value='medium'>medium</option>
                                <option value='low'>low</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor='status' className='block text-sm font-semibold text-gray-500 mb-1'>Status</label>
                            <select
                                id='status'
                                name='status'
                                value={form.status}
                                onChange={handleChange}
                                className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500 cursor-pointer'
                            >
                                <option value='pending'>pending</option>
                                <option value='completed'>completed</option>
                            </select>
                        </div>
                    </div>

                    {/* Due date */}
                    <div>
                        <label htmlFor='endDate' className='block text-sm font-semibold text-red-500 mb-1'>Due on</label>
                        <input
                            id='endDate'
                            name='endDate'
                            type='datetime-local'
                            value={form.endDate}
                            min={toInputValue(startDate)}
                            onChange={handleChange}
                            required
                            className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500 cursor-pointer'
                        />
                    </div>

                    {error && <p className='text-xs text-red-500'>{error}</p>}

                    {/* Buttons */}
                    <div className='flex gap-3 mt-2'>
                        <button
                            type='submit'
                            disabled={isSaving}
                            className='flex-1 py-2 flex justify-center items-center gap-2 rounded-md cursor-pointer bg-green-600 hover:bg-green-700 text-white text-xs font-semibold disabled:opacity-60 disabled:cursor-not-allowed'
                        >
                            {isSaving ? "Saving…" : "Save Changes"}
                        </button>
                        <button
                            onClick={handleCancel}
                            type='button'
                            disabled={isSaving}
                            className='flex-1 py-2 flex justify-center items-center gap-2 rounded-md cursor-pointer bg-gray-300 hover:bg-gray-400 text-gray-700 text-xs font-semibold disabled:opacity-60 disabled:cursor-not-allowed'
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            }
        </div>
    )
}

export default TaskPreviewCard
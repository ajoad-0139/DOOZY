'use client'

import { useAppDispatch } from '@/redux/lib/hooks'
import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { toggleIsOpenTaskModal } from '@/redux/features/utils'
import { useCreateTaskMutation } from '@/redux/features/api/task_api'
import { TaskCreateInput } from '@/types/task'

const initialForm : TaskCreateInput = {
    title: '',
    description: '',
    priority: 'medium',
    category:'personal',
    startDate: '',
    endDate: '',
}

const TaskCreateForm = () => {
    const [form, setForm] = useState(initialForm)
    const [createTask, { isLoading }] = useCreateTaskMutation();

    const dispatch = useAppDispatch()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>|React.ChangeEvent<HTMLTextAreaElement>|React.ChangeEvent<HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await createTask(form).unwrap();

            setForm(initialForm);
            dispatch(toggleIsOpenTaskModal());
        } catch (error) {
            console.error("Failed to create task:", error);
        }
    };

    const handleCancel = () => {
        setForm(initialForm)
        dispatch(toggleIsOpenTaskModal())
    }

  return (
    <div className='w-full h-full bg-[#f3efe3] flex flex-col items-start justify-start rounded-lg relative py-2 px-4'>
        <button onClick={handleCancel} className='absolute top-2 right-2 cursor-pointer'>
            <X className='text-red-600 size-7'/>
        </button>

        <h2 className='w-full pr-10 text-xl text-gray-800/90 flex items-center'>
            New task
            <Plus className='size-4 ml-2 text-gray-500'/>
        </h2>

        <div className='w-full h-px my-3 bg-gray-600/20'/>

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

            {/* Category */}
            <div>
                <label htmlFor='category' className='block text-sm font-semibold text-gray-500 mb-1'>Category</label>
                <select
                    id='category'
                    name='category'
                    value={form.category}
                    onChange={handleChange}
                    className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500 cursor-pointer'
                >
                    <option value='personal'>personal</option>
                    <option value='work'>work</option>
                    <option value='hobby'>hobby</option>
                </select>
            </div>
            {/* Priority */}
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

            {/* Start + Due date */}
            <div className='grid grid-cols-2 gap-3'>
                <div>
                    <label htmlFor='startDate' className='block text-sm font-semibold text-gray-500 mb-1'>Starts</label>
                    <input
                        id='startDate'
                        name='startDate'
                        type='datetime-local'
                        value={form.startDate}
                        onChange={handleChange}
                        required
                        className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500 cursor-pointer'
                    />
                </div>
                <div>
                    <label htmlFor='endDate' className='block text-sm font-semibold text-red-500 mb-1'>Due on</label>
                    <input
                        id='endDate'
                        name='endDate'
                        type='datetime-local'
                        value={form.endDate}
                        min={form.startDate}
                        onChange={handleChange}
                        required
                        className='w-full p-2 rounded bg-[#f8f7f2] text-gray-700 text-xs border border-gray-300 outline-none focus:border-gray-500 cursor-pointer'
                    />
                </div>
            </div>

            {/* Buttons */}
            <div className='flex gap-3 mt-2'>
                <button
                    type='submit'
                    className='flex-1 py-2 flex justify-center items-center gap-2 rounded-md cursor-pointer bg-green-600 hover:bg-green-700 text-white text-xs font-semibold'
                >
                    Create Task
                </button>
                <button
                    onClick={handleCancel}
                    type='button'
                    className='flex-1 py-2 flex justify-center items-center gap-2 rounded-md cursor-pointer bg-gray-300 hover:bg-gray-400 text-gray-700 text-xs font-semibold'
                >
                    Cancel
                </button>
            </div>
        </form>
    </div>
  )
}

export default TaskCreateForm
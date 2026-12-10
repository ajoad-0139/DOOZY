'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, X, Loader2 } from 'lucide-react'
import {
  currentIsOpenTaskSearchModal,
  toggleIsOpenTaskSearchModal,
} from '@/redux/features/utils'
import { useAppDispatch, useAppSelector } from '@/redux/lib/hooks'
import { useGetTasksQuery } from '@/redux/features/api/task_api'
import { useDebouncedValue } from '@/hooks/useDebounceHook' 
import { setViewedTask } from '@/redux/features/tasks'
import { useRouter } from 'next/navigation'
import { taskType } from '@/types/task'

const TaskSearchModal = () => {
  const isOpenTaskSearchModal = useAppSelector(currentIsOpenTaskSearchModal)
  const dispatch = useAppDispatch()
  const router = useRouter()

  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')

  const debouncedQuery = useDebouncedValue(query.trim(), 300)
  const hasQuery = debouncedQuery.length > 0

  const { data, isFetching, isError } = useGetTasksQuery(
    { search: debouncedQuery },
    { skip: !isOpenTaskSearchModal || !hasQuery }
  )

  // Never show stale results when the input is empty
  const tasks = hasQuery ? data ?? [] : []
  // True while the user is typing and the debounce hasn't fired yet
  const isPending = query.trim() !== debouncedQuery
  const isSearching = isFetching || isPending

  const handleCancel = () => {
    dispatch(toggleIsOpenTaskSearchModal())
  }

  const handleSelect = (task: taskType) => {
    dispatch(setViewedTask(task))
    router.push("/dashboard/tasks")
    handleCancel()
  }

  // Focus input on open, reset state on close
  useEffect(() => {
    if (isOpenTaskSearchModal) {
      inputRef.current?.focus()
    } else {
      setQuery('')
    }
  }, [isOpenTaskSearchModal])

  // Close on Escape
  useEffect(() => {
    if (!isOpenTaskSearchModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dispatch(toggleIsOpenTaskSearchModal())
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpenTaskSearchModal, dispatch])

  if (!isOpenTaskSearchModal) return null

  return (
    <div onClick={handleCancel} className="fixed inset-0 z-30 backdrop-blur-xs">
      <div className="w-full h-full bg-black/30 flex items-start justify-center px-4 pt-[15vh]">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search tasks"
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg max-h-[60vh] bg-[#f3efe3] rounded-md shadow-xl flex flex-col overflow-hidden"
        >
          {/* Search box */}
          <div className="w-full h-12 shrink-0 flex bg-white items-center gap-2 border border-gray-700/40 px-2 py-px pl-4 rounded-md">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find your task"
              className="flex-1 h-full text-gray-800/80 text-xs outline-none"
            />
            {isSearching && hasQuery ? (
              <Loader2 size={18} className="text-gray-700/50 animate-spin" />
            ) : query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  inputRef.current?.focus()
                }}
                aria-label="Clear search"
                className="text-gray-700/50 hover:text-gray-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            ) : (
              <Search size={18} className="text-gray-700/50" />
            )}
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto thin-scroll">
            {!query.trim() ? (
              <p className="px-6 py-8 text-center text-xs text-gray-700/60">
                Start typing to find a task.
              </p>
            ) : isError ? (
              <p className="px-6 py-8 text-center text-xs text-gray-700/60">
                Something went wrong while searching.
              </p>
            ) : tasks.length === 0 && !isSearching ? (
              <p className="px-6 py-8 text-center text-xs text-gray-700/60">
                No tasks found for “{debouncedQuery}”.
              </p>
            ) : (
              <ul
                className={`flex flex-col py-1 transition-opacity ${
                  isSearching ? 'opacity-60' : 'opacity-100'
                }`}
              >
                {tasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(task)}
                      className="w-full text-left px-4 py-2.5 hover:bg-white/70 focus-visible:bg-white/70 outline-none cursor-pointer flex flex-col gap-0.5"
                    >
                      <span className="text-xs font-medium text-gray-800 truncate">
                        {task.title}
                      </span>
                      {task.description && (
                        <span className="text-[11px] text-gray-700/60 line-clamp-1">
                          {task.description}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskSearchModal
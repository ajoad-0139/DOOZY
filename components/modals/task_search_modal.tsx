'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import {
  currentIsOpenTaskSearchModal,
  toggleIsOpenTaskSearchModal,
} from '@/redux/features/utils'
import { useAppDispatch, useAppSelector } from '@/redux/lib/hooks'
import type { taskType } from '@/types/task'
import { dummyTasks } from '@/data/dummy'

const TaskSearchModal = () => {
  const isOpenTaskSearchModal = useAppSelector(currentIsOpenTaskSearchModal)
  const dispatch = useAppDispatch()

  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  // Will hold the fetched results once search is wired up
  const [tasks, setTasks] = useState<taskType[]>([])

  const handleCancel = () => {
    dispatch(toggleIsOpenTaskSearchModal())
  }

  // Focus input on open, reset state on close
  useEffect(() => {
    if (isOpenTaskSearchModal) {
      inputRef.current?.focus()
    } else {
      setQuery('')
      setTasks([])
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

//   useEffect(()=>{
//     setTasks(dummyTasks);
//   },[])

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
            {query ? (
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
            {tasks.length === 0 ? (
              <p className="px-6 py-8 text-center text-xs text-gray-700/60">
                Start typing to find a task.
              </p>
            ) : (
              <ul className="flex flex-col py-1">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      className="w-full text-left px-4 py-2.5 hover:bg-white/70 focus-visible:bg-white/70 outline-none cursor-pointer flex flex-col gap-0.5"
                    >
                      <span className="text-xs font-medium text-gray-800 truncate">{task.title}</span>
                      {task.description && (
                        <span className="text-[11px] text-gray-700/60 line-clamp-1">{task.description}</span>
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
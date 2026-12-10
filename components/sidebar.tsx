'use client'

import Link from "next/link"
import { useMemo, useState, useSyncExternalStore } from "react"
import { useRouter } from "next/navigation"
import {
  ChevronRight,
  CircleCheck,
  CirclePlus,
  Layers2,
  LayoutList,
  LogOut,
  PanelLeft,
  Search,
  StickyNote,
} from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/redux/lib/hooks"
import {
  currentIsExpandDashboardSidebar,
  toggleIsExpandDashboardSidebar,
  toggleIsOpenTaskModal,
  toggleIsOpenTaskSearchModal,
} from "@/redux/features/utils"
import { setTaskFilters, setViewedTask } from "@/redux/features/tasks"
import { currentUser } from "@/redux/features/auth"
import { useLogoutMutation } from "@/redux/features/api/auth_api"
import { useGetTasksQuery } from "@/redux/features/api/task_api"
import type { TaskCategory, taskType } from "@/types/task"

const MAX_PER_CATEGORY = 3

const categories = [
  { key: "personal", label: "Personal" },
  { key: "work", label: "Work" },
  { key: "hobby", label: "Hobby" },
] as const

type CategoryKey = NonNullable<TaskCategory>

const Sidebar = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const isExpandDashboardSidebar = useAppSelector(currentIsExpandDashboardSidebar)

  // Fades text in/out with the sidebar width animation
  const sidebarText = `whitespace-nowrap overflow-hidden transition-opacity duration-200 ${
    isExpandDashboardSidebar ? "opacity-100 delay-150" : "opacity-0 delay-0"
  }`

  const storeUser = useAppSelector(currentUser)
  // false on the server and during hydration, true afterwards, so the first
  // client render matches the server HTML (which has no user yet)
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const user = isClient ? storeUser : null
  const initials = (user?.username ?? "")
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation()

  const { data: tasks = [] } = useGetTasksQuery({ status: "pending" })

  const grouped = useMemo(() => {
    const map: Record<CategoryKey, taskType[]> = { personal: [], work: [], hobby: [] }
    for (const task of tasks) {
      if (task.category) map[task.category].push(task)
    }
    return map
  }, [tasks])

  const handleTaskCompleted = () => {
    dispatch(setTaskFilters({ status: "completed" }))
    router.push("/dashboard/tasks")
  }

  const handleSelect = (task: taskType, key: string) => {
    dispatch(setViewedTask(task))
    router.push(`/dashboard/tasks/${key}`)
  }

  const handleLogout = async () => {
    // 1. Server: backend clears the httpOnly cookies and invalidates the refresh token
    try {
      await logout().unwrap()
    } catch (err: any) {
      // An already-expired session (401) is fine to clean up locally.
      // Any other failure means the cookies may still be valid, so stay logged in
      // (the error toast is shown by errorToastMiddleware).
      if (err?.status !== 401) return
    }

    // 2. Browser: wipe everything we control
    try {
      localStorage.clear()
      sessionStorage.clear()
      if ("caches" in window) {
        const keys = await caches.keys()
        await Promise.all(keys.map((key) => caches.delete(key)))
      }
    } catch {}

    // 3. Hard navigation: empties the whole Redux store (user, tasks, RTK Query cache)
    //    and Next.js's client-side router cache in one go.
    window.location.replace("/auth/login")
  }

  return (
    <div
      className={`${
        isExpandDashboardSidebar ? "w-64" : "w-16"
      } h-full bg-[#f5f0e2] py-4 px-[22px] flex flex-col transition-all duration-300 ease-in-out overflow-hidden`}
    >
      {/* Header: logo + toggle */}
      <div className="w-full shrink-0 flex justify-between items-center">
        <div
          className={`flex gap-2 items-center justify-center whitespace-nowrap overflow-hidden transition-opacity duration-200 ${
            isExpandDashboardSidebar ? "opacity-100 delay-150" : "opacity-0 delay-0"
          }`}
        >
          <h1 className="font-logo font-bold text-2xl text-green-900">
            d<span className="text-green-600">oo</span>zy
          </h1>
        </div>
        <button
          onClick={() => dispatch(toggleIsExpandDashboardSidebar())}
          className="cursor-pointer shrink-0"
          aria-label={isExpandDashboardSidebar ? "Collapse sidebar" : "Expand sidebar"}
        >
          <PanelLeft className="size-5 text-gray-800" />
        </button>
      </div>

      {/* Main navigation */}
      <div className="w-full shrink-0 flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90">
        <button
          onClick={() => dispatch(toggleIsOpenTaskModal())}
          className="flex items-center justify-start gap-2 cursor-pointer group"
        >
          <CirclePlus className="text-green-700/70 size-5 group-hover:text-green-800 shrink-0" />
          <p className={`${sidebarText} text-green-700/90 group-hover:text-green-800`}>Add Task</p>
        </button>

        <button
          onClick={() => dispatch(toggleIsOpenTaskSearchModal())}
          className="flex items-center justify-start gap-2 cursor-pointer group"
        >
          <Search className="text-gray-700/70 size-5 group-hover:text-gray-800 shrink-0" />
          <p className={`${sidebarText} group-hover:text-gray-800`}>Search</p>
        </button>

        <Link
          href="/dashboard/tasks"
          className="flex items-center justify-start gap-2 cursor-pointer group"
        >
          <LayoutList className="text-gray-700/70 size-5 group-hover:text-gray-800 shrink-0" />
          <p className={`${sidebarText} group-hover:text-gray-800`}>All Tasks</p>
        </Link>

        <button
          onClick={handleTaskCompleted}
          className="flex items-center justify-start gap-2 cursor-pointer group"
        >
          <CircleCheck className="text-gray-700/70 size-5 group-hover:text-gray-800 shrink-0" />
          <p className={`${sidebarText} group-hover:text-gray-800`}>Completed</p>
        </button>
      </div>

      {/* Categories: takes the remaining height and scrolls on its own */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden thin-scroll">
        {categories.map(({ key, label }) => {
          const items = grouped[key] ?? []
          const visible = items.slice(0, MAX_PER_CATEGORY)
          const remaining = items.length - visible.length

          return (
            <div
              key={key}
              className={`${sidebarText} w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90`}
            >
              <Link
                href={`/dashboard/tasks/${key}`}
                className="flex items-center justify-start gap-2"
              >
                <Layers2 className="text-gray-800/80 size-5" />
                <p className="text-gray-800/80">{label}</p>
              </Link>

              {visible.length === 0 ? (
                <p className="text-xs text-gray-700/50 pl-1">No pending tasks</p>
              ) : (
                visible.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => handleSelect(task, key)}
                    className="flex items-center justify-start gap-2 cursor-pointer group text-xs max-w-full"
                  >
                    <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80" />
                    <p className="truncate group-hover:text-gray-800/80">{task.title}</p>
                  </button>
                ))
              )}

              {remaining > 0 && (
                <Link
                  href={`/dashboard/tasks/${key}`}
                  className="flex items-center gap-1 text-xs text-green-700/80 hover:text-green-800"
                >
                  <span>{remaining} more</span>
                  <ChevronRight className="size-3.5" />
                </Link>
              )}
            </div>
          )
        })}
      </div>

      {/* Profile: pinned to the bottom, opens a logout menu */}
      <div className="shrink-0 pt-3 mt-3 border-t border-gray-700/15">
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          className="w-full flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-7 h-7 -ml-1 rounded-full shrink-0 bg-green-900 flex items-center justify-center text-[11px] font-semibold text-[#f5f0e2]">
            {initials}
          </div>
          <p
            className={`${sidebarText} min-w-0 truncate text-sm font-bold text-gray-800/90 group-hover:text-gray-900`}
          >
            {user?.username}
          </p>
        </button>

        {isMenuOpen && (
          <>
            {/* click-outside catcher */}
            <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)} />

            {/* fixed so the sidebar's overflow-hidden can't clip it */}
            <div
              role="menu"
              className={`fixed z-50 rounded-md border border-gray-700/20 bg-white p-1 shadow-lg ${
                isExpandDashboardSidebar ? "left-3 bottom-16 w-56" : "left-[72px] bottom-4 w-44"
              }`}
            >
              <p className="px-3 py-2 text-xs text-gray-700/60 truncate">
                Signed in as <span className="font-medium text-gray-800">{user?.username}</span>
              </p>
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full flex items-center gap-2 rounded px-3 py-2 text-xs text-red-600 hover:bg-red-50 disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
              >
                <LogOut className="size-4" />
                {isLoggingOut ? "Logging out..." : "Log out"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Sidebar
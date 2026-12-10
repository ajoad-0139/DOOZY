'use client'
import { useAppDispatch, useAppSelector } from "@/redux/lib/hooks"
import { closeSidebar, currentSidebarOpen } from "@/redux/features/utils"
import Sidebar from "./sidebar"

const SidebarShell = () => {
  const open = useAppSelector(currentSidebarOpen)
  const dispatch = useAppDispatch()

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => dispatch(closeSidebar())}
        />
      )}
      <div
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) dispatch(closeSidebar())
        }}
        className={`fixed inset-y-0 left-0 z-40 h-full max-w-[80vw] transition-transform duration-300 md:static md:z-auto md:max-w-none md:translate-x-0 motion-reduce:transition-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar />
      </div>
    </>
  )
}

export default SidebarShell
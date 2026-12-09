'use client'

import Image from "next/image"
import { CalendarDays, CircleCheck, CirclePlus, CircleX, Layers2, LayoutList, PanelLeft, Search, StickyNote } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/redux/lib/hooks"
import { currentIsExpandDashboardSidebar, toggleIsExpandDashboardSidebar, toggleIsOpenTaskModal, toggleIsOpenTaskSearchModal } from "@/redux/features/utils"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { setTaskFilters } from "@/redux/features/tasks"


const Sidebar = () => {
    const dispatch = useAppDispatch()
    const isExpandDashboardSidebar = useAppSelector(currentIsExpandDashboardSidebar)
    const sidebarText = `whitespace-nowrap overflow-hidden transition-opacity duration-200 ${isExpandDashboardSidebar ? 'opacity-100 delay-150' : 'opacity-0 delay-0'}`
    const router = useRouter()
    const handleTaskNavigation = ()=>{
        dispatch(setTaskFilters({status:"completed"}))
        router.push("/dashboard/tasks")
    }
    return (
    <div className={`${isExpandDashboardSidebar?'w-64':'w-14'} h-full bg-[#f5f0e2] p-4 flex flex-col transition-all duration-300 ease-in-out overflow-hidden`}>
        <div className="w-full flex justify-between items-center">
            <div className={`flex gap-2 items-center justify-center whitespace-nowrap overflow-hidden transition-opacity duration-200 ${isExpandDashboardSidebar ? 'opacity-100 delay-150' : 'opacity-0 delay-0'}`}>
                <div className="w-7 h-7 rounded-full shrink-0 bg-green-900 p-px">
                    <div className="w-full h-full rounded-full bg-[#f5f0e2]">
                        <Image width={500} height={500} alt="profile-pic" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSC5AJsWx5euVlk7c2ANrWXbJ1JZLX-ff-bWGKocNr5fswGcnJCDHk9PY&s=10"} className="w-full h-full rounded-full"/>
                    </div>
                </div>
                <p className="text-md text-gray-800/90 font-bold">Jhon Doe</p>
            </div>
            {/* <h1 className={`font-syncopate font-bold text-blue-900/90 text-xl ${isExpandDashboardSidebar ? 'opacity-100 delay-150' : 'opacity-0 delay-0'}`}>DOOZY</h1> */}
            <button onClick={()=>dispatch(toggleIsExpandDashboardSidebar())} className="cursor-pointer" >
                <PanelLeft className="size-5 text-gray-800"/>
            </button>
        </div>
        <div className="w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90">
            <button onClick={()=>dispatch(toggleIsOpenTaskModal())} className="flex items-center justify-start gap-2 cursor-pointer group">
                <CirclePlus className="text-green-700/70 size-5 group-hover:text-green-800 shrink-0"/>
                <p className={`${sidebarText} text-green-700/90 group-hover:text-green-800`}>Add Task</p>
            </button>
            <button onClick={()=>dispatch(toggleIsOpenTaskSearchModal())} className="flex items-center justify-start gap-2 cursor-pointer group">
                <Search className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className={`${sidebarText}  group-hover:text-gray-800`}>Search</p>
            </button>
            <Link href={"/dashboard/tasks"} className="flex items-center justify-start gap-2 cursor-pointer group">
                <LayoutList className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className={`${sidebarText} group-hover:text-gray-800 `}>All Tasks</p>
            </Link>
            <button onClick={handleTaskNavigation} className="flex items-center justify-start gap-2 cursor-pointer group">
                <CircleCheck className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className={`${sidebarText} group-hover:text-gray-800`}>Completed</p>
            </button>
            <button onClick={handleTaskNavigation} className="flex items-center justify-start gap-2 cursor-pointer group">
                <CircleX className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className={`${sidebarText} group-hover:text-gray-800`}>Missed</p>
            </button>
        </div>
        <div className={`${sidebarText} w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90`}>
            <Link href={"/dashboard/tasks/personal"} className="flex items-center justify-start gap-2 ">
                <Layers2 className="text-gray-800/80 size-5"/>
                <p className="text-gray-800/80">Personal</p>
            </Link>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Play Basketball</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Go to gym</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Sleep early</p>
            </div>
        </div>
        <div className={`${sidebarText} w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90`}>
            <Link href={"/dashboard/tasks/work"} className="flex items-center justify-start gap-2 ">
                <Layers2 className="text-gray-800/80 size-5"/>
                <p className="text-gray-800/80">Work</p>
            </Link>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Build todo</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Write paper</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Presentation</p>
            </div>
        </div>
        <div className={`${sidebarText} w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90`}>
            <Link href={"/dashboard/tasks/hobby"} className="flex items-center justify-start gap-2 ">
                <Layers2 className="text-gray-800/80 size-5"/>
                <p className="text-gray-800/80">Hobby</p>
            </Link>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Movie time</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="shrink-0 text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Story creation</p>
            </div>
        </div>
    </div>
  )
}

export default Sidebar
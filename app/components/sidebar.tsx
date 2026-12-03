import Image from "next/image"
import { CalendarDays, CircleCheck, CirclePlus, CircleX, Layers2, PanelLeft, Search, StickyNote } from "lucide-react"


const Sidebar = () => {
  return (
    <div className="w-full h-full bg-[#f5f0e2] p-4 flex flex-col">
        <div className="w-full flex justify-between items-center">
            <div className="flex gap-2 items-center justify-center">
                <div className="w-7 h-7 rounded-full shrink-0 bg-green-900 p-px">
                    <div className="w-full h-full rounded-full bg-[#f5f0e2]">
                        <Image width={500} height={500} alt="profile-pic" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSC5AJsWx5euVlk7c2ANrWXbJ1JZLX-ff-bWGKocNr5fswGcnJCDHk9PY&s=10"} className="w-full h-full rounded-full"/>
                    </div>
                </div>
                <p className="text-md text-gray-800/90 font-bold">Jhon Doe</p>
            </div>
            <button className="cursor-pointer" >
                <PanelLeft className="size-5 text-gray-800"/>
            </button>
        </div>
        <div className="w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90">
            <button className="flex items-center justify-start gap-2 cursor-pointer group">
                <CirclePlus className="text-green-700/70 size-5 group-hover:text-green-800"/>
                <p className="text-green-700/90 group-hover:text-green-800">Add Task</p>
            </button>
            <div className="flex items-center justify-start gap-2 cursor-pointer group">
                <Search className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className=" group-hover:text-gray-800">Search</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group">
                <CalendarDays className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className="group-hover:text-gray-800">Today</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group">
                <CircleCheck className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className="group-hover:text-gray-800">Completed</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group">
                <CircleX className="text-gray-700/70 size-5 group-hover:text-gray-800"/>
                <p className="group-hover:text-gray-800">Missed</p>
            </div>
        </div>
        <div className="w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90">
            <div className="flex items-center justify-start gap-2 ">
                <Layers2 className="text-gray-800/80 size-5"/>
                <p className="text-gray-800/80">Personal</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Play Basketball</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Go to gym</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Sleep early</p>
            </div>
        </div>
        <div className="w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90">
            <div className="flex items-center justify-start gap-2 ">
                <Layers2 className="text-gray-800/80 size-5"/>
                <p className="text-gray-800/80">Work</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Build todo</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Write paper</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Presentation</p>
            </div>
        </div>
        <div className="w-full flex flex-col items-start justify-start mt-6 gap-2 text-sm text-gray-700/90">
            <div className="flex items-center justify-start gap-2 ">
                <Layers2 className="text-gray-800/80 size-5"/>
                <p className="text-gray-800/80">Hobby</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Movie time</p>
            </div>
            <div className="flex items-center justify-start gap-2 cursor-pointer group text-xs ">
                <StickyNote className="text-gray-700/70 size-4 group-hover:text-gray-800/80"/>
                <p className=" group-hover:text-gray-800/80">Story creation</p>
            </div>
        </div>
    </div>
  )
}

export default Sidebar
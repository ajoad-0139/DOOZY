import { ChevronDown, Search } from "lucide-react"
import TaskFilters from "../task_filter"

const TaskContainer = () => {
  return (
    <div className="w-full h-full flex">
        <div className="flex-1 h-full flex flex-col items-start justify-start">
            <div className="flex w-full items-center justify-center gap-2">
                <div className="max-w-[50%] flex-1 flex h-10 bg-white items-center border border-gray-700/40 px-2 py-px pl-4 rounded-md">
                    <input type="text" placeholder="Find your task" className=" flex-1 h-full text-gray-800/80 text-xs outline-none"/>
                    <Search className="text-gray-700/50"/>
                </div>
                <div className="relative">
                    <select className="appearance-none text-xs text-gray-800/60 rounded-md border border-gray-700/40 px-3 pr-9 h-10 bg-white cursor-pointer outline-none">
                        <option value="">Change view</option>
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                    </select>
                    <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"/>
                </div>
                <TaskFilters/>
            </div>
            
        </div>
        <div className="flex-1 h-full"></div>
    </div>
  )
}

export default TaskContainer
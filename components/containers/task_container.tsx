import { ChevronDown, Search } from "lucide-react"
import TaskFilters from "../task_filter"
import TaskCard from "../task_card"



export const dummyTasks = [
  {
    id: 1,
    title: "Design review with the team",
    description: "Walk through the new dashboard mockups and collect feedback before handoff to development.",
    priority: "high",
    status: "upcoming",
    startDate: "2026-12-05T09:00",
    endDate: "2026-12-05T11:30",
  },
  {
    id: 2,
    title: "Submit monthly expense report",
    description: "Gather receipts, fill in the expense sheet and send it to the finance department for approval.",
    priority: "medium",
    status: "upcoming",
    startDate: "2026-12-07T10:00",
    endDate: "2026-12-07T12:00",
  },
  {
    id: 3,
    title: "Client onboarding call",
    description: "Introduce the project timeline, deliverables and communication channels to the new client.",
    priority: "high",
    status: "missed",
    startDate: "2026-11-28T14:00",
    endDate: "2026-11-28T15:00",
  },
  {
    id: 4,
    title: "Update project documentation",
    description: "Refresh the README, API notes and setup guide so they match the latest release.",
    priority: "low",
    status: "upcoming",
    startDate: "2026-12-10T13:30",
    endDate: "2026-12-10T16:00",
  },
  {
    id: 5,
    title: "Fix login page bug",
    description: "Users on mobile Safari can't submit the login form. Reproduce the issue, patch it and test on devices.",
    priority: "high",
    status: "missed",
    startDate: "2026-12-01T09:30",
    endDate: "2026-12-01T12:30",
  },
  {
    id: 6,
    title: "Weekly sprint planning",
    description: "Review the backlog, estimate stories and decide what goes into the next sprint.",
    priority: "medium",
    status: "upcoming",
    startDate: "2026-12-08T11:00",
    endDate: "2026-12-08T12:30",
  },
  {
    id: 7,
    title: "Organize team lunch",
    description: "Pick a restaurant, collect dietary preferences and book a table for the whole team.",
    priority: "low",
    status: "upcoming",
    startDate: "2026-12-12T12:00",
    endDate: "2026-12-12T14:00",
  },
  {
    id: 8,
    title: "Renew software licenses",
    description: "Check which tools expire this month and renew the ones the team still actively uses.",
    priority: "medium",
    status: "missed",
    startDate: "2026-11-30T10:00",
    endDate: "2026-11-30T11:00",
  },
];

const TaskContainer = () => {
  return (
    <div className="w-full h-full flex justify-center">
        <div className="flex-1 max-w-[60%] h-full flex flex-col items-start justify-start">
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
            <div className="w-full flex-1 mt-2 px-8 gap-4 flex flex-col">
                {dummyTasks.map((item:any)=><TaskCard key={item.id} id={item.id} title={item.title} description={item.description} priority={item.priority} status={item.status} startDate={item.startDate} endDate={item.endDate}/>)}
            </div>
        </div>
        <div className="flex-1 h-full"></div>
    </div>
  )
}

export default TaskContainer
import Image from "next/image"
import { ChevronDown } from "lucide-react"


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
                <button>
                    <ChevronDown className="text-gray-500 -mb-1"/>
                </button>
            </div>
            <div className="flex"></div>
        </div>
    </div>
  )
}

export default Sidebar
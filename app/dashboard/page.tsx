import Image from "next/image";
import banner from "../../public/dashboard_banner.png"
import { CircleSmall } from "lucide-react";
import Link from "next/link";

const categories = [{label:"All", value:"all"},
  {label:"Today", value:"today"},
  {label:"Missed", value:"missed"},
  {label:"Work", value:"work"},
  {label:"Hobby", value:"hobby"},
  {label:"Personal", value:"personal"},]

const DashboardPage = () => {
  return (
    <div className="w-full min-h-full flex items-center justify-center text-gray-950">
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center justify-center">
          <Image src={banner} alt="dashboard-banner" width={500} height={500} className="w-24"/>
          <p className="max-w-100 text-center text-sm text-gray-950/80">A little progress goes a long way. Choose a category, pick a task, and let’s make today count.</p>
        </div>
        <div className="h-32 w-px bg-gray-950/30"></div>
        <div className="flex flex-col items-start">
          {
            categories.map((item:any, index)=><Link href={`/dashboard/tasks/${item.value}`} key={index} className="flex group cursor-pointer items-center gap-1.5">
            <CircleSmall className="size-5 text-gray-400 transition-colors duration-200 group-hover:text-green-700" />
            <p className="text-sm text-gray-700 transition-colors duration-200 group-hover:text-green-800">{item.label}</p>
          </Link>)
          }
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
import { ClipboardList } from "lucide-react";
import TaskCard from "../cards/task_card";
import type { TaskViewProps } from "@/types/task";

const GenericView = ({ tasks }: TaskViewProps) => {
  if (tasks.length === 0) {
    return (
      <div className="w-full mt-2 px-1 sm:px-8">
        <div className="w-full py-8 flex flex-col items-center justify-center gap-1 bg-[#f7f3e8] px-4 rounded-md shadow-sm">
          <ClipboardList className="size-6 text-gray-400 mb-1" />
          <p className="text-sm font-semibold text-gray-500">No tasks found</p>
          <p className="text-xs text-gray-400">
            Try changing your filters or add a new task.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full mt-2 px-1 sm:px-8 gap-4 flex flex-col">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default GenericView;
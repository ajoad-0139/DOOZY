import TaskCard from "../cards/task_card";
import type {TaskViewProps } from "@/types/task";



const GenericView = ({ tasks }: TaskViewProps) => {
  return (
    <div className="w-full h-full mt-2 px-8 gap-4 flex flex-col">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default GenericView;
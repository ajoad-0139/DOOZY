export type taskType = {
  id: string | number;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "upcoming" | "missed";
  startDate: string; 
  endDate: string;   
};

export type TaskViewProps = {
  tasks: taskType[];
};
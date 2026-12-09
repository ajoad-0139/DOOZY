export type TaskCategory = "personal" | "hobby" | "work" |undefined;
export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "pending" | "completed" |undefined;

export type taskType = {
  id: string | number;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  startDate: string;
  endDate: string;
};


export type TaskViewProps = {
  tasks: taskType[];
};

export type TaskCreateInput = {
  title: string;
  description?: string;
  category?: TaskCategory;
  priority?: TaskPriority;
  status?: TaskStatus;
  startDate: string;
  endDate: string;
};

export type TaskUpdateInput = Partial<TaskCreateInput>;

export type TaskListFilters = {
  status?: TaskStatus;
  priority?: TaskPriority;
  category?: TaskCategory;
  search?: string;
  startDate?: string | undefined;
  endDate?: string | undefined;
  sortBy?: "latest" | "oldest";
  missed?:boolean;
  today?:boolean;
};

export type ApiEnvelope<T> = { data: T; message: string };

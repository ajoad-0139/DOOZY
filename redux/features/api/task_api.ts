
import { baseApi } from "./base_api";
import type {
  ApiEnvelope,
  taskType,
  TaskCreateInput,
  TaskListFilters,
  TaskUpdateInput,
} from "@/types/task";

export const tasksApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTasks: build.query<taskType[], TaskListFilters | void>({
        query: (filters) => {
            const { sortBy, startDate, endDate, today, missed, ...rest } = filters ?? {};

            const params = Object.fromEntries(
            Object.entries({
                ...rest,
                sort_by: sortBy,
                start_date: startDate,
                end_date: endDate,
                today: today ? "true" : undefined,
                missed: missed ? "true" : undefined,
            }).filter(([, v]) => v !== undefined && v !== null && v !== "")
            );

            return { url: "/tasks", params };
        },
        transformResponse: (res: ApiEnvelope<taskType[]>) => res.data,
        providesTags: ["Task"],
    }),

    getTask: build.query<taskType, string>({
      query: (id) => `/tasks/${id}`,
      transformResponse: (res: ApiEnvelope<taskType>) => res.data,
      providesTags: ["Task"],
    }),

    createTask: build.mutation<taskType, TaskCreateInput>({
      query: (body) => ({
        url: "/tasks",
        method: "POST",
        body,
      }),
      transformResponse: (res: ApiEnvelope<taskType>) => res.data,
      invalidatesTags: ["Task"],
    }),

    updateTask: build.mutation<
      taskType,
      { id: string |number; changes: TaskUpdateInput }
    >({
      query: ({ id, changes }) => ({
        url: `/tasks/${id}`,
        method: "PATCH",
        body: changes,
      }),
      transformResponse: (res: ApiEnvelope<taskType>) => res.data,
      invalidatesTags: ["Task"],
    }),

    deleteTask: build.mutation<void, string|number>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: "DELETE",
        responseHandler: "text",
      }),
      invalidatesTags: ["Task"],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi;

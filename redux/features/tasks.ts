import {  TaskListFilters , taskType } from "@/types/task";
import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../lib/store";


interface tasksInitialStateType {
    viewedTask : taskType | null
    deleteTaskId : string | number | null
    filters: TaskListFilters
}

const initialState : tasksInitialStateType = {
    viewedTask : null,
    deleteTaskId : null,
    filters: {
        search: "",
        status: undefined,
        priority: undefined,
        category: undefined,
        startDate: undefined,
        endDate : undefined
    },
}

const taskSlice = createSlice({
    name :"tasks",
    initialState,
    reducers:{
        setViewedTask(state, action) {
            state.viewedTask = action.payload
        },
        resetViewedTask(state){
            state.viewedTask=null
        },
        setDeleteTaskId(state, action){
            state.deleteTaskId = action.payload
        },
        resetDeleteTaskId(state) {
            state.deleteTaskId = null
        },
        setTaskFilters(state, action) {
            state.filters = {...state.filters, ...action.payload}
        }
    }
})

export default taskSlice.reducer;
export const  {setViewedTask, resetViewedTask, setDeleteTaskId, resetDeleteTaskId, setTaskFilters} = taskSlice.actions;

export const currentViewedTask = (state : RootState) => state.tasks.viewedTask;
export const currentDeleteTaskId = (state : RootState) => state.tasks.deleteTaskId;
export const currentTaskFilters = (state : RootState) => state.tasks.filters;
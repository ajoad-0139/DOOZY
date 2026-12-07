import { taskType } from "@/types/task";
import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../lib/store";


interface tasksInitialStateType {
    viewedTask : taskType | null
    deleteTaskId : string | number | null
}

const initialState : tasksInitialStateType = {
    viewedTask : null,
    deleteTaskId : null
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
        }
    }
})

export default taskSlice.reducer;
export const  {setViewedTask, resetViewedTask, setDeleteTaskId, resetDeleteTaskId} = taskSlice.actions;

export const currentViewedTask = (state : RootState) => state.tasks.viewedTask;
export const currentDeleteTaskId = (state : RootState) => state.tasks.deleteTaskId;
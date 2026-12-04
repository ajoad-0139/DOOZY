import { taskType } from "@/types/task";
import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../lib/store";


interface tasksInitialStateType {
    viewedTask : taskType | null
}

const initialState : tasksInitialStateType = {
    viewedTask : null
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
        }
    }
})

export default taskSlice.reducer;
export const  {setViewedTask, resetViewedTask} = taskSlice.actions;

export const currentViewedTask = (state : RootState) => state.tasks.viewedTask;
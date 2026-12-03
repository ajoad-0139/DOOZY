import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../lib/store";

interface initialStateType{
    isExpandDashboardSidebar:boolean,
}

const initialState:initialStateType = {
    isExpandDashboardSidebar : true
}

const utilsSlice = createSlice({
    name:'utils',
    initialState,
    reducers:{
        toggleIsExpandDashboardSidebar(state) {
            state.isExpandDashboardSidebar = !state.isExpandDashboardSidebar
        }
    }
})

export default utilsSlice.reducer;
export const {toggleIsExpandDashboardSidebar} = utilsSlice.actions;
export const currentIsExpandDashboardSidebar = (state:RootState) => state.utils.isExpandDashboardSidebar
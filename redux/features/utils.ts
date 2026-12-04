import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../lib/store";

interface initialStateType{
    isExpandDashboardSidebar:boolean,
    isOpenTaskModal:boolean,
    selectedView : 'daily' | 'weekly' |'monthly' | null
}

const initialState:initialStateType = {
    isExpandDashboardSidebar : true,
    isOpenTaskModal:false,
    selectedView: null
}

const utilsSlice = createSlice({
    name:'utils',
    initialState,
    reducers:{
        toggleIsExpandDashboardSidebar(state) {
            state.isExpandDashboardSidebar = !state.isExpandDashboardSidebar
        },
        toggleIsOpenTaskModal(state) {
            state.isOpenTaskModal= !state.isOpenTaskModal
        },
        setSelectedView(state, action) {
            state.selectedView = action.payload
        }
    }
})

export default utilsSlice.reducer;
export const {toggleIsExpandDashboardSidebar, toggleIsOpenTaskModal, setSelectedView} = utilsSlice.actions;
export const currentIsExpandDashboardSidebar = (state:RootState) => state.utils.isExpandDashboardSidebar;
export const currentIsOpenTaskModal = (state:RootState) => state.utils.isOpenTaskModal;
export const currentSelectedView = (state : RootState) => state.utils.selectedView;
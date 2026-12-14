import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../lib/store";

interface initialStateType{
    isExpandDashboardSidebar:boolean,
    isOpenTaskModal:boolean,
    isOpenTaskSearchModal:boolean,
    selectedView : 'daily' | 'weekly' |'monthly' | null,
    isSidebarOpen: boolean,
    isOpenLeaveModal: boolean
}

const initialState:initialStateType = {
    isExpandDashboardSidebar : true,
    isOpenTaskModal:false,
    isOpenTaskSearchModal:false,
    selectedView: null,
    isSidebarOpen: false,
    isOpenLeaveModal: false,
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
        },
        toggleIsOpenTaskSearchModal(state) {
            state.isOpenTaskSearchModal = !state.isOpenTaskSearchModal
        },
        toggleIsOpenLeaveModal(state) {
            state.isOpenLeaveModal = !state.isOpenLeaveModal
        },
        toggleSidebar: (state) => { state.isSidebarOpen = !state.isSidebarOpen },
        closeSidebar: (state) => { state.isSidebarOpen = false },
    }
})

export default utilsSlice.reducer;
export const {toggleIsExpandDashboardSidebar, toggleIsOpenTaskModal, setSelectedView, toggleIsOpenTaskSearchModal, toggleSidebar, closeSidebar, toggleIsOpenLeaveModal} = utilsSlice.actions;
export const currentIsExpandDashboardSidebar = (state:RootState) => state.utils.isExpandDashboardSidebar;
export const currentIsOpenTaskModal = (state:RootState) => state.utils.isOpenTaskModal;
export const currentSelectedView = (state : RootState) => state.utils.selectedView;
export const currentIsOpenTaskSearchModal = (state : RootState) => state.utils.isOpenTaskSearchModal;
export const currentIsOpenLeaveModal = (state: RootState) => state.utils.isOpenLeaveModal;
export const currentSidebarOpen = (state: RootState) => state.utils.isSidebarOpen
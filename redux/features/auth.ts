// redux/features/auth.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../lib/store";
import type { User } from "@/types/user";

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null as User | null },
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions; // this line was missing
export const currentUser = (state: RootState) => state.auth.user;
export default authSlice.reducer;
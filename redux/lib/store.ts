import { configureStore } from '@reduxjs/toolkit'
import utils from '../features/utils'
import tasks from '../features/tasks'

export const store = configureStore({
  reducer: {
    utils,
    tasks
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
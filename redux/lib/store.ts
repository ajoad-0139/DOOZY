import { configureStore } from '@reduxjs/toolkit'
import utils from '../features/utils'
import tasks from '../features/tasks'
import { baseApi } from '../features/api/base_api'

export const store = configureStore({
  reducer: {
    utils,
    tasks,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
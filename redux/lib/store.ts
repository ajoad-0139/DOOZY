import { configureStore } from '@reduxjs/toolkit'
import utils from '../features/utils'
import tasks from '../features/tasks'
import auth from '../features/auth'
import { baseApi } from '../features/api/base_api'
import { errorToastMiddleware } from './error_handler_middleware'

export const store = configureStore({
  reducer: {
    utils,
    tasks,
    auth,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware, errorToastMiddleware),
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
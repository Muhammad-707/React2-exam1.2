import { configureStore } from '@reduxjs/toolkit'
import reduxUsers from './Redux'

export const store = configureStore({
  reducer: {
    reduxUsers: reduxUsers
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
import { createSlice } from '@reduxjs/toolkit'

export interface ReduxUser {
  id: number,
  name: string,
  surname: string
}

export const initialState = {
  data: [
    { id: 1, name: 'Stiv', surname: 'Jobs' },
    { id: 2, name: 'Mike', surname: 'Tyson' },
    { id: 3, name: 'Bill', surname: 'Gates' },
    { id: 4, name: 'Mark', surname: 'Zuckerberg' },
    { id: 5, name: 'Cristiono', surname: 'Ronaldo' },
  ] as ReduxUser[]
}

export const counterSlice = createSlice({
  name: 'reduxUsers',
  initialState,
  reducers: {
    addRedux: (state, { payload }) => {
      state.data.push(payload)
    },
    deleteRedux: (state, { payload }) => {
      state.data = state.data.filter(e => e.id != payload)
    },
    updateRedux: (state, { payload }) => {
      state.data = state.data.map(e => e.id == payload.id ? payload : e)
    }
  },
})

export const { addRedux, deleteRedux, updateRedux } = counterSlice.actions
export default counterSlice.reducer
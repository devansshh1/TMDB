import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:null,
}

export const PeopleSlice = createSlice({
  name: 'people',
  initialState,
  reducers: {
  loadpeople: (state,action) => {
      state.value=action.payload
    },
    removepeople:(state,action) => {
      state.value=null
    }
  },
})

// Action creators are generated for each case reducer function
export const { loadpeople, removepeople } = PeopleSlice.actions

export default PeopleSlice.reducer
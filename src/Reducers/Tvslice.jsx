import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value:null,
}

export const tvSlice = createSlice({
  name: 'tv',
  initialState,
  reducers: {
  loadtv: (state,action) => {
      state.value=action.payload
    },
    removetv:(state,action) => {
      state.value=null
    }
  },
})

// Action creators are generated for each case reducer function
export const { loadtv, removetv } = tvSlice.actions

export default tvSlice.reducer
import { configureStore } from '@reduxjs/toolkit'
import PeopleReducer from '../Reducers/Peopleslice'
import movieReducer from '../Reducers/Movieslice'
import tvReducer from '../Reducers/Tvslice'

export const store = configureStore({
  reducer: {
    people: PeopleReducer,
    movie: movieReducer,
    tv: tvReducer,
  },
})
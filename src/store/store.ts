import { configureStore } from '@reduxjs/toolkit'
import trainsSearchResultsReducer from './slices/searchResultsSlice'
import searchParamsReducer from './slices/searchParamsSlice'
import bookingReducer from './slices/bookingSlice'

export const store = configureStore({
  reducer: {
    trainsSearchResults: trainsSearchResultsReducer,
    searchParams: searchParamsReducer,
    booking: bookingReducer
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
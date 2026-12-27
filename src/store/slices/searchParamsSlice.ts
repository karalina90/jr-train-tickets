import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
    from: string;
    to: string;
    departureDate: string;
    returnDate: string;
    tripType: 'round' | 'one_way';
    passengersCount: number; 
}

const initialState: SearchState = {
    from: '',
    to: '',
    returnDate: '',
    departureDate: '',
    tripType: 'round',
    passengersCount: 1,
};

const searchParamsSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setFrom(state, action: PayloadAction<string>) {
            state.from = action.payload;
        },

        setTo(state, action: PayloadAction<string>) {
            state.to = action.payload;
        },

        setDepartureDate(state, action: PayloadAction<string>){
            state.departureDate = action.payload;
        },

        setReturnDate(state, action: PayloadAction<string>){
            state.returnDate = action.payload;
        },

        setTripType(state, action: PayloadAction<'round' | 'one_way'>){
            state.tripType = action.payload;
        },

        addPassengers(state) {
            if (state.passengersCount < 10) 
                state.passengersCount++;     
        },

        removePassengers(state) {
            if (state.passengersCount > 1)
                state.passengersCount--; 
        }, 

        resetSearch() {
            return initialState;
        },
        
    }
});

export const { setFrom, setTo, setDepartureDate, setReturnDate, setTripType, addPassengers, removePassengers, resetSearch } = searchParamsSlice.actions;

export default searchParamsSlice.reducer;

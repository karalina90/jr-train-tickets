import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Passenger {
    id: string;
    fullName: string;
    phone: string;
    email: string;
    birthDate: string;
}

export interface MealItem {
    id: number;
    qty: number;
}

interface BookingState {
    trainId: number | null;
    classCode: string | null;
    passengers: Passenger[];
    extraBaggageCount: number;
    meals: MealItem[];
    appliedOfferCode: string | null;
}

const initialState: BookingState = {
    trainId: null,
    classCode: null,
    passengers: [],
    extraBaggageCount: 0,
    meals: [],
    appliedOfferCode: null,
};


const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers:{
        saveBooking(state, action: PayloadAction<{
            trainId: number;
            classCode: string;
            passengers: Passenger[]
        }>){
            state.trainId = action.payload.trainId;
            state.classCode = action.payload.classCode;
            state.passengers = action.payload.passengers;
        },

        addExtraBaggage(state) {
            state.extraBaggageCount++;
        },

        addMeal(state, action: PayloadAction<number>) {
            const meal = state.meals.find(el => el.id === action.payload);
            if(meal) meal.qty++;
            else state.meals.push({id: action.payload, qty: 1});
        },

        applyOffer(state, action: PayloadAction<string | null>) {
            state.appliedOfferCode = action.payload;
        },

        resetBooking() {
            return initialState;
        }
    }

});


export const { saveBooking, addExtraBaggage, addMeal, applyOffer, resetBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
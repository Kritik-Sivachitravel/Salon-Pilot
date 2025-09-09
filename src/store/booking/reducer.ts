// src/store/booking/reducer.ts

import {
  SUBMIT_BOOKING,
  BOOKING_SUCCESS,
  BOOKING_FAILURE,
  BookingState
} from './types';

const initialState: BookingState = {
  loading: false,
};

export default function bookingReducer(
  state = initialState,
  action: any
): BookingState {
  switch (action.type) {
    case SUBMIT_BOOKING:
      return { ...state, loading: true, error: undefined };
    case BOOKING_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case BOOKING_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

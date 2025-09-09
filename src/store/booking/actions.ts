// src/store/booking/actions.ts

import {
  SUBMIT_BOOKING,
  BOOKING_SUCCESS,
  BOOKING_FAILURE,
  BookingData
} from './types';

// action creators
export const submitBooking = (payload: BookingData) => ({
  type:    SUBMIT_BOOKING,
  payload
});

export const bookingSuccess = (payload: any) => ({
  type:    BOOKING_SUCCESS,
  payload
});

export const bookingFailure = (error: string) => ({
  type:    BOOKING_FAILURE,
  payload: error
});


// src/store/booking/types.ts

// action type constants
export const SUBMIT_BOOKING  = 'booking/SUBMIT_BOOKING' as const;
export const BOOKING_SUCCESS = 'booking/BOOKING_SUCCESS' as const;
export const BOOKING_FAILURE = 'booking/BOOKING_FAILURE' as const;

// payload & state types
export interface BookingData {
  firstName: string;
  lastName:  string;
  email:     string;
  phone:     string;
  services:  string[];
  date:      string;
  time:      string;
  stylist:   string;
  notes:     string;
}

export interface BookingState {
  loading: boolean;
  data?:   BookingData;
  error?:  string;
}

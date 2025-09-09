// src/store/booking/sagas.ts
import { takeEvery, call, put } from 'redux-saga/effects';
import type { AnyAction }         from 'redux';
import {
  SUBMIT_BOOKING,
  BOOKING_SUCCESS,
  BOOKING_FAILURE,
  BookingData
} from './types';

// pretend API call
function postBookingApi(data: BookingData) {
  return fetch('/api/bookings', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  }).then(res => {
    if (!res.ok) throw new Error(res.statusText);
    return res.json();
  });
}

// ✨ annotate the generator return types to satisfy TS
function* handleSubmitBooking(action: AnyAction): Generator<any, void, any> {
  try {
    const result: any = yield call(postBookingApi, action.payload);
    yield put({ type: BOOKING_SUCCESS, payload: result });
  } catch (err: any) {
    yield put({ type: BOOKING_FAILURE, payload: err.message });
  }
}

export default function* bookingSaga(): Generator {
  yield takeEvery(SUBMIT_BOOKING, handleSubmitBooking);
}


// src/store/index.ts
import { configureStore }      from '@reduxjs/toolkit';
import createSagaMiddleware     from 'redux-saga';
import bookingReducer           from './booking/reducer';
import bookingSaga              from './booking/sagas';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    booking: bookingReducer
  },
  middleware: (getDefault) =>
    getDefault({ thunk: false }).concat(sagaMiddleware),
  // Vite: use import.meta.env.DEV instead of process.env
  devTools: import.meta.env.DEV
});

sagaMiddleware.run(bookingSaga);

export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import toggleReducer from './toggleSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    toggle: toggleReducer,
  },
});

// Since JS doesn't have types, you can optionally export helpers like this
export const getRootState = () => store.getState();
export const getAppDispatch = () => store.dispatch;

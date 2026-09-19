import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authApi } from '../features/auth/services/authApi';
import { messagingApi } from '@/features/messaging/services/messagingApi';
import { homeApi } from '@/features/military/home/services/homeApi'; // STEP 1: add

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [messagingApi.reducerPath]: messagingApi.reducer, // add
    [homeApi.reducerPath]: homeApi.reducer, // STEP 1: add
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      messagingApi.middleware, // add messagingApi.middleware
      homeApi.middleware, // STEP 1: add
    ),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
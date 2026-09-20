import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authApi } from '../features/auth/services/authApi';
import { messagingApi } from '@/features/messaging/services/messagingApi';
import { homeApi } from '@/features/military/home/services/homeApi'; // STEP 1: add
import { pcsApi } from '@/features/military/pcs/services/pcsApi'; // PCS tab: task/move mutations
import { jobsApi } from '@/features/jobs/services/jobsApi'; // Jobs: partner + military

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [messagingApi.reducerPath]: messagingApi.reducer, // add
    [homeApi.reducerPath]: homeApi.reducer, // STEP 1: add
    [pcsApi.reducerPath]: pcsApi.reducer, // PCS tab
    [jobsApi.reducerPath]: jobsApi.reducer, // Jobs
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      messagingApi.middleware, // add messagingApi.middleware
      homeApi.middleware, // STEP 1: add
      pcsApi.middleware, // PCS tab
      jobsApi.middleware, // Jobs
    ),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

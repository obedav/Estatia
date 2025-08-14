// store/index.ts
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/auth.slice'
import dashboardReducer from './slices/dashboard.slice'

import propertiesReducer from './slices/properties.slice'
import leadsReducer from './slices/leads.slice'
import chatReducer from './slices/chatSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    chat: chatReducer,
    properties: propertiesReducer,
    leads: leadsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        chat: chatReducer,
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatchnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
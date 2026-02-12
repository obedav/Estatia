// store/index.ts
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/auth.slice'
import dashboardReducer from './slices/dashboard.slice'
import propertiesReducer from './slices/properties.slice'
import leadsReducer from './slices/leads.slice'
import chatReducer from './slices/chatSlice'
import propertyListingReducer from './slices/property-listing.slice'
import searchReducer from './slices/search.slice'
import verificationReducer from './slices/verification.slice'
import reviewsReducer from './slices/reviews.slice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    chat: chatReducer,
    properties: propertiesReducer,
    leads: leadsReducer,
    propertyListing: propertyListingReducer,
    search: searchReducer,
    verification: verificationReducer,
    reviews: reviewsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredPaths: ['propertyListing.formData.images'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatchnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
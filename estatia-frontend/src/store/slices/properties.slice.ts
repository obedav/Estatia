import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import { Property } from '@/types'

interface PropertiesState {
  properties: Property[]
  selectedProperty: Property | null
  isLoading: boolean
  isUploading: boolean
  error: string | null
  uploadProgress: number
  totalCount: number
  currentPage: number
  pageSize: number
}

const initialState: PropertiesState = {
  properties: [],
  selectedProperty: null,
  isLoading: false,
  isUploading: false,
  error: null,
  uploadProgress: 0,
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
}

// Async thunks
export const fetchProperties = createAsyncThunk(
  'properties/fetchProperties',
  async ({ page = 1, pageSize = 10 }: { page?: number; pageSize?: number } = {}, { rejectWithValue }) => {
    try {
      const response = await apiClient.getProperties()
      if (!response.success) {
        return rejectWithValue(response.message || 'Failed to fetch properties')
      }
      return { properties: response.data, page, pageSize }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch properties')
    }
  }
)

export const uploadProperty = createAsyncThunk(
  'properties/uploadProperty',
  async (propertyData: FormData, { rejectWithValue, dispatch }) => {
    try {
      // This would be your actual upload endpoint
      // const response = await apiClient.uploadProperty(propertyData)
      
      // Simulate upload for now
      dispatch(setUploadProgress(0))
      
      // Simulate progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 100))
        dispatch(setUploadProgress(i))
      }
      
      // Refresh properties after upload
      dispatch(fetchProperties())
      
      return 'Property uploaded successfully'
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to upload property')
    }
  }
)

export const deleteProperty = createAsyncThunk(
  'properties/deleteProperty',
  async (propertyId: number, { rejectWithValue, dispatch }) => {
    try {
      // This would be your actual delete endpoint
      // const response = await apiClient.deleteProperty(propertyId)
      
      // Remove from local state
      dispatch(removeProperty(propertyId))
      
      return propertyId
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete property')
    }
  }
)

const propertiesSlice = createSlice({
  name: 'properties',
  initialState,
  reducers: {
    setSelectedProperty: (state, action: PayloadAction<Property | null>) => {
      state.selectedProperty = action.payload
    },
    addProperty: (state, action: PayloadAction<Property>) => {
      state.properties.unshift(action.payload)
      state.totalCount += 1
    },
    updateProperty: (state, action: PayloadAction<Property>) => {
      const index = state.properties.findIndex(p => p.id === action.payload.id)
      if (index !== -1) {
        state.properties[index] = action.payload
      }
    },
    removeProperty: (state, action: PayloadAction<number>) => {
      state.properties = state.properties.filter(p => p.id !== action.payload)
      state.totalCount -= 1
      if (state.selectedProperty?.id === action.payload) {
        state.selectedProperty = null
      }
    },
    setUploadProgress: (state, action: PayloadAction<number>) => {
      state.uploadProgress = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch properties
      .addCase(fetchProperties.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.isLoading = false
        state.properties = action.payload.properties
        state.currentPage = action.payload.page
        state.pageSize = action.payload.pageSize
        state.totalCount = action.payload.properties.length
        state.error = null
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Upload property
      .addCase(uploadProperty.pending, (state) => {
        state.isUploading = true
        state.uploadProgress = 0
        state.error = null
      })
      .addCase(uploadProperty.fulfilled, (state) => {
        state.isUploading = false
        state.uploadProgress = 100
        state.error = null
      })
      .addCase(uploadProperty.rejected, (state, action) => {
        state.isUploading = false
        state.uploadProgress = 0
        state.error = action.payload as string
      })
      // Delete property
      .addCase(deleteProperty.rejected, (state, action) => {
        state.error = action.payload as string
      })
  },
})

export const {
  setSelectedProperty,
  addProperty,
  updateProperty,
  removeProperty,
  setUploadProgress,
  clearError,
  setCurrentPage,
  setPageSize,
} = propertiesSlice.actions

export default propertiesSlice.reducer
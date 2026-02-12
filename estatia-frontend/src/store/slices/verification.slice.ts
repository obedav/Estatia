import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import {
  AgentVerification,
  PropertyVerification,
  VerificationDocument,
  VerificationState,
  VerificationStatus,
  initialVerificationState
} from '@/types/verification'

// Async thunks
export const submitAgentVerification = createAsyncThunk(
  'verification/submitAgent',
  async (formData: FormData, { rejectWithValue }) => {
    try {
      // Placeholder API call - will be replaced with actual endpoint
      const response = await fetch('/api/Verification/agent', {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to submit verification')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to submit verification'
      )
    }
  }
)

export const getAgentVerificationStatus = createAsyncThunk(
  'verification/getAgentStatus',
  async (_, { rejectWithValue }) => {
    try {
      // Placeholder API call
      const response = await fetch('/api/Verification/status', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to get verification status')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to get verification status'
      )
    }
  }
)

export const submitPropertyVerification = createAsyncThunk(
  'verification/submitProperty',
  async ({ propertyId, formData }: { propertyId: string; formData: FormData }, { rejectWithValue }) => {
    try {
      // Placeholder API call
      const response = await fetch(`/api/Property/${propertyId}/verification`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to submit property verification')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to submit property verification'
      )
    }
  }
)

export const reuploadDocument = createAsyncThunk(
  'verification/reuploadDocument',
  async ({ documentId, formData }: { documentId: string; formData: FormData }, { rejectWithValue }) => {
    try {
      // Placeholder API call
      const response = await fetch(`/api/Verification/document/${documentId}`, {
        method: 'PUT',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to reupload document')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to reupload document'
      )
    }
  }
)

const verificationSlice = createSlice({
  name: 'verification',
  initialState: initialVerificationState,
  reducers: {
    // Upload progress tracking
    setUploadProgress: (state, action: PayloadAction<{ documentId: string; progress: number }>) => {
      state.uploadProgress[action.payload.documentId] = action.payload.progress
    },
    clearUploadProgress: (state, action: PayloadAction<string>) => {
      delete state.uploadProgress[action.payload]
    },

    // Local state updates (for optimistic UI)
    updateAgentVerificationStatus: (state, action: PayloadAction<VerificationStatus>) => {
      if (state.agentVerification) {
        state.agentVerification.status = action.payload
      }
    },

    // Error handling
    clearError: (state) => {
      state.error = null
    },

    // Reset state
    resetVerification: (state) => {
      return initialVerificationState
    },

    // Set verification data directly (for SSR)
    setAgentVerification: (state, action: PayloadAction<AgentVerification | null>) => {
      state.agentVerification = action.payload
    },
    setPropertyVerifications: (state, action: PayloadAction<PropertyVerification[]>) => {
      state.propertyVerifications = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      // Submit agent verification
      .addCase(submitAgentVerification.pending, (state) => {
        state.isSubmitting = true
        state.error = null
      })
      .addCase(submitAgentVerification.fulfilled, (state, action) => {
        state.isSubmitting = false
        state.agentVerification = action.payload
      })
      .addCase(submitAgentVerification.rejected, (state, action) => {
        state.isSubmitting = false
        state.error = action.payload as string
      })

      // Get agent verification status
      .addCase(getAgentVerificationStatus.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getAgentVerificationStatus.fulfilled, (state, action) => {
        state.isLoading = false
        state.agentVerification = action.payload
      })
      .addCase(getAgentVerificationStatus.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Submit property verification
      .addCase(submitPropertyVerification.pending, (state) => {
        state.isSubmitting = true
        state.error = null
      })
      .addCase(submitPropertyVerification.fulfilled, (state, action) => {
        state.isSubmitting = false
        state.propertyVerifications.push(action.payload)
      })
      .addCase(submitPropertyVerification.rejected, (state, action) => {
        state.isSubmitting = false
        state.error = action.payload as string
      })

      // Reupload document
      .addCase(reuploadDocument.pending, (state) => {
        state.isSubmitting = true
        state.error = null
      })
      .addCase(reuploadDocument.fulfilled, (state, action) => {
        state.isSubmitting = false
        // Update the document in agent verification
        if (state.agentVerification && action.payload) {
          const docType = action.payload.type
          if (docType === 'nin') {
            state.agentVerification.ninDocument = action.payload
          } else if (docType === 'id-card') {
            state.agentVerification.idCardDocument = action.payload
          } else if (docType === 'cac') {
            state.agentVerification.cacDocument = action.payload
          }
        }
      })
      .addCase(reuploadDocument.rejected, (state, action) => {
        state.isSubmitting = false
        state.error = action.payload as string
      })
  }
})

export const {
  setUploadProgress,
  clearUploadProgress,
  updateAgentVerificationStatus,
  clearError,
  resetVerification,
  setAgentVerification,
  setPropertyVerifications
} = verificationSlice.actions

export default verificationSlice.reducer

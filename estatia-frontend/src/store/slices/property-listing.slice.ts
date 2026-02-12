import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import {
  PropertyListingFormData,
  PropertyListingState,
  PropertyImage,
  initialPropertyListingData
} from '@/types/property-listing'

const initialState: PropertyListingState = {
  formData: initialPropertyListingData,
  currentStep: 0,
  isSubmitting: false,
  submitError: null,
  isDraft: false,
  draftId: null,
  lastSaved: null
}

// Async thunks
export const submitPropertyListing = createAsyncThunk(
  'propertyListing/submit',
  async (formData: PropertyListingFormData, { rejectWithValue }) => {
    try {
      // First, create the property
      const propertyData = {
        title: formData.title,
        description: formData.description,
        listingType: formData.listingType,
        propertyType: formData.propertyType,
        state: formData.state,
        area: formData.area,
        address: formData.address,
        landmark: formData.landmark,
        hideExactLocation: formData.hideExactLocation,
        price: formData.price,
        priceType: formData.priceType,
        agencyFee: formData.agencyFee,
        cautionFee: formData.cautionFee,
        serviceCharge: formData.serviceCharge,
        bedrooms: formData.bedrooms,
        bathrooms: formData.bathrooms,
        toilets: formData.toilets,
        parkingSpaces: formData.parkingSpaces,
        squareMeters: formData.squareMeters,
        features: formData.features,
        documents: formData.documents,
        videoUrl: formData.videoUrl,
        virtualTourUrl: formData.virtualTourUrl
      }

      const response = await apiClient.createProperty(propertyData)

      // Then upload images if any
      if (formData.images.length > 0 && response.data?.id) {
        const formDataImages = new FormData()
        formData.images.forEach((img, index) => {
          if (img.file) {
            formDataImages.append('images', img.file)
          }
        })

        await apiClient.uploadPropertyImages(response.data.id, formDataImages)
      }

      return response.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to submit property listing'
      )
    }
  }
)

export const saveDraft = createAsyncThunk(
  'propertyListing/saveDraft',
  async (formData: PropertyListingFormData, { rejectWithValue }) => {
    try {
      // Placeholder for draft saving API
      const response = await apiClient.createProperty({
        ...formData,
        status: 'draft'
      })
      return response.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to save draft'
      )
    }
  }
)

export const loadDraft = createAsyncThunk(
  'propertyListing/loadDraft',
  async (draftId: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.getPropertyById(parseInt(draftId))
      return response.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to load draft'
      )
    }
  }
)

const propertyListingSlice = createSlice({
  name: 'propertyListing',
  initialState,
  reducers: {
    // Step navigation
    nextStep: (state) => {
      if (state.currentStep < 4) {
        state.currentStep += 1
      }
    },
    prevStep: (state) => {
      if (state.currentStep > 0) {
        state.currentStep -= 1
      }
    },
    goToStep: (state, action: PayloadAction<number>) => {
      if (action.payload >= 0 && action.payload <= 4) {
        state.currentStep = action.payload
      }
    },

    // Form data updates
    updateFormData: (state, action: PayloadAction<Partial<PropertyListingFormData>>) => {
      state.formData = { ...state.formData, ...action.payload }
    },

    // Image management
    addImage: (state, action: PayloadAction<PropertyImage>) => {
      if (state.formData.images.length < 20) {
        state.formData.images.push(action.payload)
      }
    },
    removeImage: (state, action: PayloadAction<string>) => {
      state.formData.images = state.formData.images.filter(
        (img) => img.id !== action.payload
      )
    },
    updateImageProgress: (state, action: PayloadAction<{ id: string; progress: number }>) => {
      const image = state.formData.images.find((img) => img.id === action.payload.id)
      if (image) {
        image.uploadProgress = action.payload.progress
      }
    },
    setImageUploaded: (state, action: PayloadAction<{ id: string; url: string }>) => {
      const image = state.formData.images.find((img) => img.id === action.payload.id)
      if (image) {
        image.uploaded = true
        image.preview = action.payload.url
      }
    },
    setImageError: (state, action: PayloadAction<{ id: string; error: string }>) => {
      const image = state.formData.images.find((img) => img.id === action.payload.id)
      if (image) {
        image.error = action.payload.error
      }
    },
    reorderImages: (state, action: PayloadAction<{ fromIndex: number; toIndex: number }>) => {
      const { fromIndex, toIndex } = action.payload
      const [removed] = state.formData.images.splice(fromIndex, 1)
      state.formData.images.splice(toIndex, 0, removed)
    },

    // Features management
    toggleFeature: (state, action: PayloadAction<string>) => {
      const index = state.formData.features.indexOf(action.payload)
      if (index === -1) {
        state.formData.features.push(action.payload)
      } else {
        state.formData.features.splice(index, 1)
      }
    },

    // Documents management
    toggleDocument: (state, action: PayloadAction<string>) => {
      const index = state.formData.documents.indexOf(action.payload)
      if (index === -1) {
        state.formData.documents.push(action.payload)
      } else {
        state.formData.documents.splice(index, 1)
      }
    },

    // Error handling
    clearError: (state) => {
      state.submitError = null
    },

    // Reset form
    resetForm: (state) => {
      state.formData = initialPropertyListingData
      state.currentStep = 0
      state.isSubmitting = false
      state.submitError = null
      state.isDraft = false
      state.draftId = null
      state.lastSaved = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Submit listing
      .addCase(submitPropertyListing.pending, (state) => {
        state.isSubmitting = true
        state.submitError = null
      })
      .addCase(submitPropertyListing.fulfilled, (state) => {
        state.isSubmitting = false
        state.formData = initialPropertyListingData
        state.currentStep = 0
        state.isDraft = false
        state.draftId = null
      })
      .addCase(submitPropertyListing.rejected, (state, action) => {
        state.isSubmitting = false
        state.submitError = action.payload as string
      })

      // Save draft
      .addCase(saveDraft.pending, (state) => {
        state.isSubmitting = true
      })
      .addCase(saveDraft.fulfilled, (state, action) => {
        state.isSubmitting = false
        state.isDraft = true
        state.draftId = action.payload?.id
        state.lastSaved = new Date().toISOString()
      })
      .addCase(saveDraft.rejected, (state, action) => {
        state.isSubmitting = false
        state.submitError = action.payload as string
      })

      // Load draft
      .addCase(loadDraft.pending, (state) => {
        state.isSubmitting = true
      })
      .addCase(loadDraft.fulfilled, (state, action) => {
        state.isSubmitting = false
        if (action.payload) {
          state.formData = { ...initialPropertyListingData, ...action.payload }
          state.isDraft = true
          state.draftId = action.payload.id
        }
      })
      .addCase(loadDraft.rejected, (state, action) => {
        state.isSubmitting = false
        state.submitError = action.payload as string
      })
  }
})

export const {
  nextStep,
  prevStep,
  goToStep,
  updateFormData,
  addImage,
  removeImage,
  updateImageProgress,
  setImageUploaded,
  setImageError,
  reorderImages,
  toggleFeature,
  toggleDocument,
  clearError,
  resetForm
} = propertyListingSlice.actions

export default propertyListingSlice.reducer

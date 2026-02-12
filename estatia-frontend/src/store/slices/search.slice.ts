import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import { searchLocations } from '@/lib/data/nigeria'
import {
  SearchFilters,
  SearchResult,
  SearchState,
  LocationSuggestion,
  SavedSearch,
  RecentSearch,
  initialSearchFilters,
  initialSearchState
} from '@/types/search'

// Async thunks
export const searchProperties = createAsyncThunk(
  'search/searchProperties',
  async (filters: SearchFilters, { rejectWithValue }) => {
    try {
      const response = await apiClient.searchProperties({
        query: filters.query,
        listingType: filters.listingType || undefined,
        propertyType: filters.propertyType || undefined,
        state: filters.state || undefined,
        area: filters.area || undefined,
        minPrice: filters.minPrice || undefined,
        maxPrice: filters.maxPrice || undefined,
        bedrooms: filters.bedrooms || undefined,
        bathrooms: filters.bathrooms || undefined,
        features: filters.features.length > 0 ? filters.features : undefined,
        isFurnished: filters.isFurnished ?? undefined,
        isServiced: filters.isServiced ?? undefined,
        isNewlyBuilt: filters.isNewlyBuilt ?? undefined,
        hasVerifiedAgent: filters.hasVerifiedAgent ?? undefined,
        sortBy: filters.sortBy,
        page: filters.page,
        pageSize: filters.pageSize
      })

      return response.data || response
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to search properties'
      )
    }
  }
)

export const saveSearch = createAsyncThunk(
  'search/saveSearch',
  async ({ name, filters }: { name: string; filters: SearchFilters }, { rejectWithValue }) => {
    try {
      // Placeholder API call
      const response = await apiClient.searchProperties({ action: 'save', name, filters } as any)
      return response.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to save search'
      )
    }
  }
)

export const getSavedSearches = createAsyncThunk(
  'search/getSavedSearches',
  async (_, { rejectWithValue }) => {
    try {
      // Placeholder API call
      const response = await apiClient.searchProperties({ action: 'getSaved' } as any)
      return response.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to get saved searches'
      )
    }
  }
)

export const deleteSavedSearch = createAsyncThunk(
  'search/deleteSavedSearch',
  async (searchId: string, { rejectWithValue }) => {
    try {
      // Placeholder API call
      await apiClient.searchProperties({ action: 'delete', searchId } as any)
      return searchId
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to delete saved search'
      )
    }
  }
)

const searchSlice = createSlice({
  name: 'search',
  initialState: initialSearchState,
  reducers: {
    // Filter updates
    setFilters: (state, action: PayloadAction<Partial<SearchFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    resetFilters: (state) => {
      state.filters = initialSearchFilters
    },
    setQuery: (state, action: PayloadAction<string>) => {
      state.filters.query = action.payload
    },
    setListingType: (state, action: PayloadAction<SearchFilters['listingType']>) => {
      state.filters.listingType = action.payload
    },
    setPropertyType: (state, action: PayloadAction<string>) => {
      state.filters.propertyType = action.payload
    },
    setLocation: (state, action: PayloadAction<{ state?: string; area?: string }>) => {
      if (action.payload.state !== undefined) {
        state.filters.state = action.payload.state
        // Reset area when state changes
        if (action.payload.area === undefined) {
          state.filters.area = ''
        }
      }
      if (action.payload.area !== undefined) {
        state.filters.area = action.payload.area
      }
    },
    setPriceRange: (state, action: PayloadAction<{ min?: number | null; max?: number | null }>) => {
      if (action.payload.min !== undefined) {
        state.filters.minPrice = action.payload.min
      }
      if (action.payload.max !== undefined) {
        state.filters.maxPrice = action.payload.max
      }
    },
    setBedrooms: (state, action: PayloadAction<string>) => {
      state.filters.bedrooms = action.payload
    },
    setBathrooms: (state, action: PayloadAction<string>) => {
      state.filters.bathrooms = action.payload
    },
    toggleFeature: (state, action: PayloadAction<string>) => {
      const index = state.filters.features.indexOf(action.payload)
      if (index === -1) {
        state.filters.features.push(action.payload)
      } else {
        state.filters.features.splice(index, 1)
      }
    },
    setSortBy: (state, action: PayloadAction<SearchFilters['sortBy']>) => {
      state.filters.sortBy = action.payload
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload
    },

    // Autocomplete
    searchSuggestions: (state, action: PayloadAction<string>) => {
      const query = action.payload.trim()
      if (query.length < 2) {
        state.suggestions = []
        return
      }

      const locations = searchLocations(query)
      state.suggestions = locations.map((loc): LocationSuggestion => ({
        type: loc.type,
        state: loc.state,
        area: loc.area,
        displayText: loc.area
          ? `${loc.area}, ${loc.state}`
          : loc.state
      }))
    },
    clearSuggestions: (state) => {
      state.suggestions = []
    },

    // Recent searches
    addRecentSearch: (state, action: PayloadAction<RecentSearch>) => {
      // Remove duplicate if exists
      state.recentSearches = state.recentSearches.filter(
        (search) => search.query !== action.payload.query
      )
      // Add to beginning
      state.recentSearches.unshift(action.payload)
      // Keep only last 10
      state.recentSearches = state.recentSearches.slice(0, 10)
    },
    clearRecentSearches: (state) => {
      state.recentSearches = []
    },

    // Modal state
    openAdvancedModal: (state) => {
      state.isAdvancedModalOpen = true
    },
    closeAdvancedModal: (state) => {
      state.isAdvancedModalOpen = false
    },

    // Error handling
    clearError: (state) => {
      state.error = null
    },

    // Set results directly (for SSR/initial load)
    setResults: (state, action: PayloadAction<{
      results: SearchResult[]
      total: number
      totalPages: number
    }>) => {
      state.results = action.payload.results
      state.total = action.payload.total
      state.totalPages = action.payload.totalPages
    }
  },
  extraReducers: (builder) => {
    builder
      // Search properties
      .addCase(searchProperties.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(searchProperties.fulfilled, (state, action) => {
        state.isLoading = false
        state.results = action.payload?.results || action.payload || []
        state.total = action.payload?.total || 0
        state.totalPages = action.payload?.totalPages || 0
      })
      .addCase(searchProperties.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Save search
      .addCase(saveSearch.pending, (state) => {
        state.isLoading = true
      })
      .addCase(saveSearch.fulfilled, (state, action) => {
        state.isLoading = false
        if (action.payload) {
          state.savedSearches.push(action.payload)
        }
      })
      .addCase(saveSearch.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Get saved searches
      .addCase(getSavedSearches.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getSavedSearches.fulfilled, (state, action) => {
        state.isLoading = false
        state.savedSearches = action.payload || []
      })
      .addCase(getSavedSearches.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Delete saved search
      .addCase(deleteSavedSearch.fulfilled, (state, action) => {
        state.savedSearches = state.savedSearches.filter(
          (search) => search.id !== action.payload
        )
      })
  }
})

export const {
  setFilters,
  resetFilters,
  setQuery,
  setListingType,
  setPropertyType,
  setLocation,
  setPriceRange,
  setBedrooms,
  setBathrooms,
  toggleFeature,
  setSortBy,
  setPage,
  searchSuggestions,
  clearSuggestions,
  addRecentSearch,
  clearRecentSearches,
  openAdvancedModal,
  closeAdvancedModal,
  clearError,
  setResults
} = searchSlice.actions

export default searchSlice.reducer

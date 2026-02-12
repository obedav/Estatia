import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import {
  Review,
  ReviewStats,
  ReviewsState,
  ReviewFormData,
  ReviewsListFilters,
  VoteRequest,
  initialReviewsState
} from '@/types/reviews'

// Async thunks
export const fetchReviews = createAsyncThunk(
  'reviews/fetchReviews',
  async (
    {
      targetType,
      targetId,
      page = 1,
      pageSize = 10,
      filters
    }: {
      targetType: 'agent' | 'property'
      targetId: string
      page?: number
      pageSize?: number
      filters?: ReviewsListFilters
    },
    { rejectWithValue }
  ) => {
    try {
      // Placeholder API call - will be replaced with actual endpoint
      const endpoint = targetType === 'property'
        ? `/api/Property/${targetId}/reviews`
        : `/api/Agent/${targetId}/reviews`

      const response = await fetch(
        `${endpoint}?page=${page}&pageSize=${pageSize}${filters?.sortBy ? `&sortBy=${filters.sortBy}` : ''}${filters?.rating ? `&rating=${filters.rating}` : ''}`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch reviews')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch reviews'
      )
    }
  }
)

export const fetchReviewStats = createAsyncThunk(
  'reviews/fetchStats',
  async (
    { targetType, targetId }: { targetType: 'agent' | 'property'; targetId: string },
    { rejectWithValue }
  ) => {
    try {
      const endpoint = targetType === 'property'
        ? `/api/Property/${targetId}/reviews/stats`
        : `/api/Agent/${targetId}/reviews/stats`

      const response = await fetch(endpoint, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to fetch review stats')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to fetch review stats'
      )
    }
  }
)

export const submitReview = createAsyncThunk(
  'reviews/submit',
  async (reviewData: ReviewFormData, { rejectWithValue }) => {
    try {
      const endpoint = reviewData.targetType === 'property'
        ? `/api/Property/${reviewData.targetId}/reviews`
        : `/api/Agent/${reviewData.targetId}/reviews`

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify({
          rating: reviewData.rating,
          title: reviewData.title,
          content: reviewData.content
        })
      })

      if (!response.ok) {
        throw new Error('Failed to submit review')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to submit review'
      )
    }
  }
)

export const voteOnReview = createAsyncThunk(
  'reviews/vote',
  async ({ reviewId, vote }: VoteRequest, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/Reviews/${reviewId}/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify({ vote })
      })

      if (!response.ok) {
        throw new Error('Failed to vote on review')
      }

      return { reviewId, vote }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to vote on review'
      )
    }
  }
)

export const respondToReview = createAsyncThunk(
  'reviews/respond',
  async ({ reviewId, content }: { reviewId: string; content: string }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/Reviews/${reviewId}/respond`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify({ content })
      })

      if (!response.ok) {
        throw new Error('Failed to respond to review')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to respond to review'
      )
    }
  }
)

export const reportReview = createAsyncThunk(
  'reviews/report',
  async (
    { reviewId, reason, details }: { reviewId: string; reason: string; details?: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch(`/api/Reviews/${reviewId}/report`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify({ reason, details })
      })

      if (!response.ok) {
        throw new Error('Failed to report review')
      }

      return { reviewId }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'Failed to report review'
      )
    }
  }
)

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState: initialReviewsState,
  reducers: {
    // Filter updates
    setFilters: (state, action: PayloadAction<Partial<ReviewsListFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    resetFilters: (state) => {
      state.filters = {
        sortBy: 'newest',
        rating: null,
        verified: null
      }
    },

    // Pagination
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload
    },

    // Error handling
    clearError: (state) => {
      state.error = null
    },

    // Reset state
    resetReviews: (state) => {
      return initialReviewsState
    },

    // Set reviews directly (for SSR)
    setReviews: (state, action: PayloadAction<Review[]>) => {
      state.reviews = action.payload
    },
    setStats: (state, action: PayloadAction<ReviewStats>) => {
      state.stats = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch reviews
      .addCase(fetchReviews.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.isLoading = false
        state.reviews = action.payload?.reviews || action.payload || []
        state.totalPages = action.payload?.totalPages || 0
        state.hasMore = action.payload?.hasMore || false
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Fetch stats
      .addCase(fetchReviewStats.fulfilled, (state, action) => {
        state.stats = action.payload
      })

      // Submit review
      .addCase(submitReview.pending, (state) => {
        state.isSubmitting = true
        state.error = null
      })
      .addCase(submitReview.fulfilled, (state, action) => {
        state.isSubmitting = false
        // Add new review to the beginning of the list
        if (action.payload) {
          state.reviews.unshift(action.payload)
        }
        // Update stats if available
        if (state.stats) {
          state.stats.totalReviews += 1
          // Recalculate average (simplified)
          const newTotal = state.stats.totalReviews
          const oldAvg = state.stats.averageRating
          const newRating = action.payload?.rating || 5
          state.stats.averageRating = ((oldAvg * (newTotal - 1)) + newRating) / newTotal
        }
      })
      .addCase(submitReview.rejected, (state, action) => {
        state.isSubmitting = false
        state.error = action.payload as string
      })

      // Vote on review
      .addCase(voteOnReview.fulfilled, (state, action) => {
        const review = state.reviews.find((r) => r.id === action.payload.reviewId)
        if (review) {
          const previousVote = review.userVote
          review.userVote = action.payload.vote

          // Update counts
          if (previousVote === 'helpful') {
            review.helpfulCount -= 1
          } else if (previousVote === 'not-helpful') {
            review.notHelpfulCount -= 1
          }

          if (action.payload.vote === 'helpful') {
            review.helpfulCount += 1
          } else {
            review.notHelpfulCount += 1
          }
        }
      })

      // Respond to review
      .addCase(respondToReview.fulfilled, (state, action) => {
        const review = state.reviews.find((r) => r.id === action.payload.reviewId)
        if (review && action.payload.response) {
          review.response = action.payload.response
        }
      })
  }
})

export const {
  setFilters,
  resetFilters,
  setPage,
  clearError,
  resetReviews,
  setReviews,
  setStats
} = reviewsSlice.actions

export default reviewsSlice.reducer

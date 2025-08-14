import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import { DashboardStats, Activity } from '@/types'

interface DashboardState {
  stats: DashboardStats | null
  recentActivity: Activity[]
  weeklyActivity: any[] // Add this for weekly activity data
  isLoading: boolean
  error: string | null
  lastUpdated: string | null
}

const initialState: DashboardState = {
  stats: null,
  recentActivity: [], // Renamed from activities to match component
  weeklyActivity: [],
  isLoading: false,
  error: null,
  lastUpdated: null,
}

// Async thunks
export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      console.log('📊 Redux: Fetching dashboard stats...')
      
      // Fetch main dashboard data
      const response = await apiClient.getDashboardStats()
      console.log('📋 Dashboard API response:', response)
      
      // Fetch recent activity (separate endpoint)
      let recentActivity = []
      try {
        recentActivity = await apiClient.getRecentActivity()
        console.log('📋 Recent activity response:', recentActivity)
      } catch (activityError) {
        console.warn('⚠️ Failed to fetch recent activity:', activityError)
      }

      // Fetch weekly activity (separate endpoint)
      let weeklyActivity = []
      try {
        weeklyActivity = await apiClient.getWeeklyActivity()
        console.log('📋 Weekly activity response:', weeklyActivity)
      } catch (weeklyError) {
        console.warn('⚠️ Failed to fetch weekly activity:', weeklyError)
      }

      // Your API client returns response.data directly, not wrapped in { success: true }
      return {
        stats: response,
        recentActivity: recentActivity || [],
        weeklyActivity: weeklyActivity || []
      }
    } catch (error: any) {
      console.error('❌ Dashboard fetch error:', error)
      
      // Handle different error scenarios
      if (error.response?.status === 401) {
        return rejectWithValue('Authentication required. Please log in again.')
      }
      
      if (error.response?.status === 404) {
        return rejectWithValue('Dashboard endpoint not found. Check if backend is running.')
      }
      
      if (error.code === 'ECONNREFUSED') {
        return rejectWithValue('Cannot connect to server. Is the backend running on https://localhost:7034?')
      }
      
      return rejectWithValue(
        error.response?.data?.message || 
        error.message || 
        'Failed to fetch dashboard stats'
      )
    }
  }
)

export const refreshDashboard = createAsyncThunk(
  'dashboard/refresh',
  async (_, { dispatch }) => {
    return dispatch(fetchDashboardStats())
  }
)

// Add separate thunk for fetching just recent activity
export const fetchRecentActivity = createAsyncThunk(
  'dashboard/fetchRecentActivity',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.getRecentActivity()
      return response
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 
        'Failed to fetch recent activity'
      )
    }
  }
)

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearDashboard: (state) => {
      state.stats = null
      state.recentActivity = []
      state.weeklyActivity = []
      state.error = null
      state.lastUpdated = null
    },
    clearError: (state) => {
      state.error = null
    },
    addActivity: (state, action: PayloadAction<Activity>) => {
      state.recentActivity.unshift(action.payload)
      // Keep only the last 50 activities
      if (state.recentActivity.length > 50) {
        state.recentActivity = state.recentActivity.slice(0, 50)
      }
    },
    updateStats: (state, action: PayloadAction<Partial<DashboardStats>>) => {
      if (state.stats) {
        state.stats = { ...state.stats, ...action.payload }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Main dashboard stats
      .addCase(fetchDashboardStats.pending, (state) => {
        state.isLoading = true
        state.error = null
        console.log('🔄 Dashboard loading started...')
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.isLoading = false
        state.stats = action.payload.stats
        state.recentActivity = action.payload.recentActivity
        state.weeklyActivity = action.payload.weeklyActivity
        state.lastUpdated = new Date().toISOString()
        state.error = null
        console.log('✅ Dashboard data loaded successfully:', {
          hasStats: !!state.stats,
          activityCount: state.recentActivity.length,
          weeklyCount: state.weeklyActivity.length
        })
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
        console.log('❌ Dashboard loading failed:', action.payload)
      })
      
      // Recent activity only
      .addCase(fetchRecentActivity.fulfilled, (state, action) => {
        state.recentActivity = action.payload
      })
  },
})

export const { clearDashboard, clearError, addActivity, updateStats } = dashboardSlice.actions
export default dashboardSlice.reducer
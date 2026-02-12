import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import { User, LoginRequest, RegisterRequest, AuthResponse } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  successMessage: string | null
  isEmailVerified: boolean
}

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  successMessage: null,
  isEmailVerified: false,
}

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await apiClient.login(credentials)
      
      // DEBUG: Log the actual response structure
      console.log('🔍 API Response:', response)
      console.log('🔍 Response type:', typeof response)
      console.log('🔍 Response keys:', Object.keys(response || {}))
      
      // Temporary: Accept any response that exists
      if (!response) {
        return rejectWithValue('No response from server')
      }
      
      return response
    } catch (error: any) {
      console.error('Login error:', error)
      
      // Handle different error scenarios
      if (error.response?.status === 401) {
        return rejectWithValue('Invalid username or password')
      }
      
      if (error.response?.status === 404) {
        return rejectWithValue('API endpoint not found. Check if backend is running.')
      }
      
      if (error.code === 'ECONNREFUSED') {
        return rejectWithValue('Cannot connect to server. Is the backend running on https://localhost:7034?')
      }
      
      return rejectWithValue(
        error.response?.data?.message || 
        error.message || 
        'Login failed. Please try again.'
      )
    }
  }
)

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData: RegisterRequest, { rejectWithValue }) => {
    try {
      const response = await apiClient.register(userData)
      return response
    } catch (error: any) {
      console.error('Registration error:', error)
      return rejectWithValue(
        error.response?.data?.message || 
        error.message || 
        'Registration failed'
      )
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { dispatch }) => {
    try {
      await apiClient.logout()
    } catch (error) {
      console.error('Logout error:', error)
      // Continue with logout even if API call fails
    } finally {
      dispatch(clearAuth())
    }
  }
)

// Initialize auth from localStorage
export const initializeAuth = createAsyncThunk(
  'auth/initializeAuth',
  async (_, { dispatch }) => {
    try {
      const token = apiClient.getToken()
      if (token) {
        // Optionally verify token with server
        try {
          const userProfile = await apiClient.getProfile()
          return { token, user: userProfile }
        } catch (error) {
          // Token might be expired, clear it
          apiClient.clearToken()
          return null
        }
      }
      return null
    } catch (error) {
      console.error('Initialize auth error:', error)
      return null
    }
  }
)

// Forgot Password
export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (email: string, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/Auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to send reset email')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.message || 'Failed to send password reset email'
      )
    }
  }
)

// Reset Password
export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async ({ token, password }: { token: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/Auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to reset password')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.message || 'Failed to reset password'
      )
    }
  }
)

// Verify Email
export const verifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async (token: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/Auth/verify-email?token=${token}`, {
        method: 'POST'
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to verify email')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.message || 'Failed to verify email'
      )
    }
  }
)

// Update Profile
export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData: Partial<User> & { phone?: string; bio?: string; company?: string; location?: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/Auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify(profileData)
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to update profile')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.message || 'Failed to update profile'
      )
    }
  }
)

// Change Password (for logged-in users)
export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (
    { currentPassword, newPassword }: { currentPassword: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch('/api/Auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify({ currentPassword, newPassword })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to change password')
      }

      return await response.json()
    } catch (error: any) {
      return rejectWithValue(
        error.message || 'Failed to change password'
      )
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null
      state.token = null
      state.refreshToken = null
      state.isAuthenticated = false
      state.error = null
      state.successMessage = null
      apiClient.clearToken() // Ensure client token is also cleared
    },
    clearError: (state) => {
      state.error = null
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        
        // Handle your .NET API response structure: ApiResponse<AuthResponse>
        const payload = action.payload
        console.log('🔍 Login payload received:', payload)
        
        // Your API returns: { success: true, data: { token: "...", user: {...} }, message: "..." }
        const responseData = payload.data || payload
        
        // Extract user data
        state.user = responseData.user || payload.user || null
        
        // Extract token
        state.token = responseData.token || responseData.accessToken || payload.token || null
        
        // Extract refresh token
        state.refreshToken = responseData.refreshToken || payload.refreshToken || null
        
        state.error = null
        
        console.log('✅ Login successful:', {
          hasUser: !!state.user,
          hasToken: !!state.token,
          hasRefreshToken: !!state.refreshToken,
          tokenPreview: state.token ? state.token.substring(0, 20) + '...' : 'NULL'
        })
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = false
        state.error = action.payload as string
        console.log('❌ Login failed:', action.payload)
      })
      
      // Register cases
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.error = null
        // Don't auto-login after registration
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      
      // Logout cases
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.refreshToken = null
        state.isAuthenticated = false
        state.error = null
        state.isLoading = false
      })
      
      // Initialize auth cases
      .addCase(initializeAuth.fulfilled, (state, action) => {
        if (action.payload?.token) {
          state.token = action.payload.token
          state.user = action.payload.user || null
          state.isAuthenticated = true
        }
      })

      // Forgot password cases
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false
        state.successMessage = 'Password reset email sent. Please check your inbox.'
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Reset password cases
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false
        state.successMessage = 'Password reset successful. You can now log in with your new password.'
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Verify email cases
      .addCase(verifyEmail.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(verifyEmail.fulfilled, (state) => {
        state.isLoading = false
        state.isEmailVerified = true
        state.successMessage = 'Email verified successfully!'
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Update profile cases
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false
        if (action.payload?.user || action.payload?.data) {
          state.user = action.payload.user || action.payload.data
        }
        state.successMessage = 'Profile updated successfully!'
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Change password cases
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false
        state.successMessage = 'Password changed successfully!'
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  },
})

export const { clearAuth, clearError, clearSuccessMessage, setUser } = authSlice.actions
export default authSlice.reducer
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import { Lead } from '@/types'

interface LeadsState {
  leads: Lead[]
  selectedLead: Lead | null
  isLoading: boolean
  error: string | null
  totalCount: number
  currentPage: number
  pageSize: number
  statusFilter: string
  searchQuery: string
}

const initialState: LeadsState = {
  leads: [],
  selectedLead: null,
  isLoading: false,
  error: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
  statusFilter: 'all',
  searchQuery: '',
}

// Async thunks
export const fetchLeads = createAsyncThunk(
  'leads/fetchLeads',
  async (
    { 
      page = 1, 
      pageSize = 10, 
      status = 'all', 
      search = '' 
    }: { 
      page?: number
      pageSize?: number
      status?: string
      search?: string
    } = {}, 
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.getLeads()
      if (!response.success) {
        return rejectWithValue(response.message || 'Failed to fetch leads')
      }
      
      let filteredLeads = response.data
      
      // Apply status filter
      if (status !== 'all') {
        filteredLeads = filteredLeads.filter((lead: Lead) => lead.status === status)
      }
      
      // Apply search filter
      if (search) {
        filteredLeads = filteredLeads.filter((lead: Lead) =>
          lead.name.toLowerCase().includes(search.toLowerCase()) ||
          lead.email.toLowerCase().includes(search.toLowerCase())
        )
      }
      
      return { 
        leads: filteredLeads, 
        page, 
        pageSize, 
        status, 
        search,
        totalCount: filteredLeads.length 
      }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch leads')
    }
  }
)

export const updateLeadStatus = createAsyncThunk(
  'leads/updateLeadStatus',
  async ({ leadId, status }: { leadId: number; status: Lead['status'] }, { rejectWithValue }) => {
    try {
      // This would be your actual update endpoint
      // const response = await apiClient.updateLeadStatus(leadId, status)
      
      // For now, simulate the update
      return { leadId, status }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update lead status')
    }
  }
)

export const addLeadNote = createAsyncThunk(
  'leads/addLeadNote',
  async ({ leadId, note }: { leadId: number; note: string }, { rejectWithValue }) => {
    try {
      // This would be your actual add note endpoint
      // const response = await apiClient.addLeadNote(leadId, note)
      
      return { leadId, note, timestamp: new Date().toISOString() }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add note')
    }
  }
)

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    setSelectedLead: (state, action: PayloadAction<Lead | null>) => {
      state.selectedLead = action.payload
    },
    addLead: (state, action: PayloadAction<Lead>) => {
      state.leads.unshift(action.payload)
      state.totalCount += 1
    },
    updateLead: (state, action: PayloadAction<Lead>) => {
      const index = state.leads.findIndex(l => l.id === action.payload.id)
      if (index !== -1) {
        state.leads[index] = action.payload
      }
    },
    removeLead: (state, action: PayloadAction<number>) => {
      state.leads = state.leads.filter(l => l.id !== action.payload)
      state.totalCount -= 1
      if (state.selectedLead?.id === action.payload) {
        state.selectedLead = null
      }
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.statusFilter = action.payload
      state.currentPage = 1 // Reset to first page when filtering
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
      state.currentPage = 1 // Reset to first page when searching
    },
    clearError: (state) => {
      state.error = null
    },
    markAsContacted: (state, action: PayloadAction<number>) => {
      const lead = state.leads.find(l => l.id === action.payload)
      if (lead && lead.status === 'new') {
        lead.status = 'contacted'
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch leads
      .addCase(fetchLeads.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.isLoading = false
        state.leads = action.payload.leads
        state.currentPage = action.payload.page
        state.pageSize = action.payload.pageSize
        state.statusFilter = action.payload.status
        state.searchQuery = action.payload.search
        state.totalCount = action.payload.totalCount
        state.error = null
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Update lead status
      .addCase(updateLeadStatus.fulfilled, (state, action) => {
        const { leadId, status } = action.payload
        const lead = state.leads.find(l => l.id === leadId)
        if (lead) {
          lead.status = status
        }
      })
      .addCase(updateLeadStatus.rejected, (state, action) => {
        state.error = action.payload as string
      })
      // Add lead note
      .addCase(addLeadNote.rejected, (state, action) => {
        state.error = action.payload as string
      })
  },
})

export const {
  setSelectedLead,
  addLead,
  updateLead,
  removeLead,
  setCurrentPage,
  setPageSize,
  setStatusFilter,
  setSearchQuery,
  clearError,
  markAsContacted,
} = leadsSlice.actions

export default leadsSlice.reducer
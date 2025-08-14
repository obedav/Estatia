import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { apiClient } from '@/lib/api'
import { ChatMessage, ChatSession } from '@/types'
import { generateSessionId } from '@/lib/utils'

interface ChatState {
  sessions: ChatSession[]
  currentSessionId: string | null
  messages: Record<string, ChatMessage[]>
  isLoading: boolean
  isTyping: boolean
  error: string | null
}

const initialState: ChatState = {
  sessions: [],
  currentSessionId: null,
  messages: {},
  isLoading: false,
  isTyping: false,
  error: null,
}

// Async thunks
export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ message, sessionId }: { message: string; sessionId?: string }, { rejectWithValue, getState, dispatch }) => {
    try {
      const state = getState() as { chat: ChatState }
      const currentSessionId = sessionId || state.chat.currentSessionId || generateSessionId()
      
      // Add user message immediately
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        content: message,
        role: 'user',
        timestamp: new Date().toISOString(),
        sessionId: currentSessionId,
      }
      
      dispatch(addMessage(userMessage))
      dispatch(setTyping(true))
      
      // Send to API
      const response = await apiClient.sendMessage(message, currentSessionId)
      
      if (!response.success) {
        return rejectWithValue(response.message || 'Failed to send message')
      }
      
      // Add assistant response
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: response.data.response || 'Sorry, I could not process your request.',
        role: 'assistant',
        timestamp: new Date().toISOString(),
        sessionId: currentSessionId,
      }
      
      return { assistantMessage, sessionId: currentSessionId }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send message')
    }
  }
)

export const createNewSession = createAsyncThunk(
  'chat/createNewSession',
  async (_, { dispatch }) => {
    const sessionId = generateSessionId()
    const session: ChatSession = {
      id: sessionId,
      userId: 0, // Will be set based on authenticated user
      startedAt: new Date().toISOString(),
      lastMessageAt: new Date().toISOString(),
      leadCaptured: false,
    }
    
    dispatch(addSession(session))
    dispatch(setCurrentSession(sessionId))
    
    return session
  }
)

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      const { sessionId } = action.payload
      if (!state.messages[sessionId]) {
        state.messages[sessionId] = []
      }
      state.messages[sessionId].push(action.payload)
    },
    addSession: (state, action: PayloadAction<ChatSession>) => {
      state.sessions.push(action.payload)
    },
    setCurrentSession: (state, action: PayloadAction<string>) => {
      state.currentSessionId = action.payload
    },
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload
    },
    clearMessages: (state, action: PayloadAction<string>) => {
      const sessionId = action.payload
      if (state.messages[sessionId]) {
        state.messages[sessionId] = []
      }
    },
    clearAllSessions: (state) => {
      state.sessions = []
      state.messages = {}
      state.currentSessionId = null
    },
    clearError: (state) => {
      state.error = null
    },
    updateSessionLeadStatus: (state, action: PayloadAction<{ sessionId: string; leadCaptured: boolean }>) => {
      const { sessionId, leadCaptured } = action.payload
      const session = state.sessions.find(s => s.id === sessionId)
      if (session) {
        session.leadCaptured = leadCaptured
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isLoading = false
        state.isTyping = false
        
        // Add assistant message
        const { assistantMessage, sessionId } = action.payload
        if (!state.messages[sessionId]) {
          state.messages[sessionId] = []
        }
        state.messages[sessionId].push(assistantMessage)
        
        // Update session last message time
        const session = state.sessions.find(s => s.id === sessionId)
        if (session) {
          session.lastMessageAt = assistantMessage.timestamp
        }
        
        state.error = null
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isLoading = false
        state.isTyping = false
        state.error = action.payload as string
      })
  },
})

export const {
  addMessage,
  addSession,
  setCurrentSession,
  setTyping,
  clearMessages,
  clearAllSessions,
  clearError,
  updateSessionLeadStatus,
} = chatSlice.actions

export default chatSlice.reducer
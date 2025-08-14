// store/slices/chatSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { chatApi, ChatMessage, ChatContext, ChatMessageRequest } from '@/lib/api/chatApi';

interface ChatState {
  messages: ChatMessage[];
  conversationId: string | null;
  isLoading: boolean;
  error: string | null;
  suggestedQuestions: string[];
  context: ChatContext | null;
  isOpen: boolean;
}

const initialState: ChatState = {
  messages: [],
  conversationId: null,
  isLoading: false,
  error: null,
  suggestedQuestions: [],
  context: null,
  isOpen: false,
};

// Async thunk for sending messages
export const sendChatMessage = createAsyncThunk(
  'chat/sendMessage',
  async (request: ChatMessageRequest, { rejectWithValue }) => {
    try {
      const response = await chatApi.sendMessage(request);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to send message');
    }
  }
);

// Async thunk for getting suggested questions
export const getSuggestedQuestions = createAsyncThunk(
  'chat/getSuggestedQuestions',
  async (context: string, { rejectWithValue }) => {
    try {
      const response = await chatApi.getSuggestedQuestions(context);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to get suggested questions');
    }
  }
);

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    openChat: (state) => {
      state.isOpen = true;
    },
    closeChat: (state) => {
      state.isOpen = false;
    },
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.messages.push(action.payload);
    },
    updateContext: (state, action: PayloadAction<Partial<ChatContext>>) => {
      state.context = { ...state.context, ...action.payload };
    },
    clearChat: (state) => {
      state.messages = [];
      state.conversationId = null;
      state.error = null;
      state.suggestedQuestions = [];
    },
    setConversationId: (state, action: PayloadAction<string>) => {
      state.conversationId = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        
        // Add AI response message
        const aiMessage: ChatMessage = {
          id: Date.now().toString() + '_ai',
          message: action.payload.response,
          timestamp: new Date(),
          isUser: false,
        };
        
        state.messages.push(aiMessage);
        state.conversationId = action.payload.conversationId;
        state.suggestedQuestions = action.payload.suggestedQuestions || [];
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        
        // Add error message
        const errorMessage: ChatMessage = {
          id: Date.now().toString() + '_error',
          message: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date(),
          isUser: false,
        };
        
        state.messages.push(errorMessage);
      })
      .addCase(getSuggestedQuestions.fulfilled, (state, action) => {
        state.suggestedQuestions = action.payload;
      });
  },
});

export const {
  openChat,
  closeChat,
  toggleChat,
  addMessage,
  updateContext,
  clearChat,
  setConversationId,
  clearError,
} = chatSlice.actions;

export default chatSlice.reducer;
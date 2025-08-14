// lib/api/chatApi.ts
export interface ChatMessage {
  id: string;
  message: string;
  response?: string;
  timestamp: Date;
  isUser: boolean;
  isLoading?: boolean;
}

export interface ChatContext {
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  propertyType?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  recentProperties?: PropertyInfo[];
}

export interface PropertyInfo {
  id: number;
  title: string;
  location: string;
  price: number;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
}

export interface ChatMessageRequest {
  message: string;
  conversationId?: string;
  propertyId?: string;
  context?: ChatContext;
}

export interface ChatMessageResponse {
  response: string;
  conversationId: string;
  isSuccess: boolean;
  errorMessage?: string;
  suggestedQuestions?: string[];
}

// API Response wrapper to match your backend
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
  errors?: string[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5034/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('authToken');
};

// Helper function to make authenticated requests
const makeAuthenticatedRequest = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
  }

  return response;
};

export const chatApi = {
  async sendMessage(request: ChatMessageRequest): Promise<ChatMessageResponse> {
    try {
      const response = await makeAuthenticatedRequest(`${API_BASE_URL}/chat/message`, {
        method: 'POST',
        body: JSON.stringify(request),
      });

      const result = await response.json();
      
      // Handle both direct response and wrapped response
      if (result.data) {
        return result.data; // If wrapped in ApiResponse
      }
      return result; // If direct response
    } catch (error) {
      console.error('Failed to send message:', error);
      // Return error response in expected format
      return {
        response: 'I apologize, but I\'m experiencing technical difficulties. Please try again.',
        conversationId: request.conversationId || '',
        isSuccess: false,
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        suggestedQuestions: ['Can you help me find properties?', 'What areas do you serve?', 'How can I contact an agent?']
      };
    }
  },

  async getSuggestedQuestions(context: string): Promise<string[]> {
    try {
      const response = await makeAuthenticatedRequest(`${API_BASE_URL}/chat/suggested-questions`, {
        method: 'POST',
        body: JSON.stringify({ context }),
      });

      const result = await response.json();
      
      // Handle both direct array and wrapped response
      if (Array.isArray(result)) {
        return result;
      }
      if (result.data && Array.isArray(result.data)) {
        return result.data;
      }
      
      return result.suggestedQuestions || [];
    } catch (error) {
      console.error('Failed to get suggested questions:', error);
      // Return default suggestions on error
      return [
        'What\'s your budget range?',
        'Which areas are you most interested in?',
        'Would you like to schedule a viewing?'
      ];
    }
  },

  async getConversationHistory(conversationId: string): Promise<ChatMessage[]> {
    try {
      const response = await makeAuthenticatedRequest(`${API_BASE_URL}/chat/history/${conversationId}`, {
        method: 'GET',
      });

      const result = await response.json();
      
      // Handle both direct array and wrapped response
      if (Array.isArray(result)) {
        return result;
      }
      if (result.data && Array.isArray(result.data)) {
        return result.data;
      }
      
      return [];
    } catch (error) {
      console.error('Failed to get conversation history:', error);
      return [];
    }
  },

  async updateConversationContext(conversationId: string, context: ChatContext): Promise<void> {
    try {
      await makeAuthenticatedRequest(`${API_BASE_URL}/chat/context/${conversationId}`, {
        method: 'PUT',
        body: JSON.stringify(context),
      });
    } catch (error) {
      console.error('Failed to update conversation context:', error);
      // Don't throw - context updates shouldn't break the chat
    }
  }
};

export default chatApi;
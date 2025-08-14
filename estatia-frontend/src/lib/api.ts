import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { AuthResponse, LoginRequest, RegisterRequest, ApiResponse } from '@/types';

class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      // Updated to use HTTPS (your backend runs on 7034 HTTPS)
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7034',
      headers: {
        'Content-Type': 'application/json',
      },
      // Add this to handle self-signed certificates in development
      timeout: 10000,
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });

    // FIXED: Response interceptor - Don't auto-redirect on 401
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          console.log('🔑 401 Unauthorized - clearing token');
          this.clearToken();
          // DON'T auto-redirect - let the component handle it
          // if (typeof window !== 'undefined') {
          //   window.location.href = '/login';
          // }
        }
        return Promise.reject(error);
      }
    );

    // Initialize token from localStorage
    this.initializeToken();
  }

  private initializeToken() {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        this.token = token;
        console.log('🔑 Token initialized from localStorage');
      }
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
      console.log('🔑 Token saved to localStorage');
    }
  }

  getToken(): string | null {
    if (!this.token && typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
    return this.token;
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      console.log('🔑 Token cleared from localStorage');
    }
  }

  // =====================
  // AUTHENTICATION METHODS
  // =====================
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    console.log('🚀 Attempting login...');
    const response: AxiosResponse<AuthResponse> = await this.client.post('/api/Auth/login', credentials);
    
    console.log('📋 Login response:', response.data);
    
    // Handle the actual response structure from your backend
    if (response.data && response.data.token) {
      this.setToken(response.data.token);
      // Store user data
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      console.log('✅ Login successful');
    }
    return response.data;
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.client.post('/api/Auth/register', userData);
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      // Call backend logout endpoint
      await this.client.post('/api/Auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearToken();
    }
  }

  async refreshToken(): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.client.post('/api/Auth/refresh');
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  async getProfile(): Promise<any> {
    const response = await this.client.get('/api/Auth/profile');
    return response.data;
  }

  // =====================
  // DASHBOARD METHODS
  // =====================
  async getDashboardStats(): Promise<any> {
    console.log('📊 Fetching dashboard stats...');
    const response = await this.client.get('/api/Dashboard');
    return response.data;
  }

  async getRecentActivity(): Promise<any[]> {
    const response = await this.client.get('/api/Dashboard/recent-activity');
    return response.data;
  }

  async getWeeklyActivity(): Promise<any[]> {
    const response = await this.client.get('/api/Dashboard/weekly-activity');
    return response.data;
  }

  // =====================
  // CHAT METHODS
  // =====================
  async sendMessage(messageData: {
    message: string;
    conversationId?: string;
    context?: any;
  }): Promise<any> {
    const response = await this.client.post('/api/Chat/message', messageData);
    return response.data;
  }

  async getSuggestedQuestions(conversationId: string): Promise<string[]> {
    const response = await this.client.post(`/api/Chat/suggested-questions/${conversationId}`);
    return response.data;
  }

  async captureLeadInformation(leadData: any): Promise<any> {
    const response = await this.client.post('/api/Chat/lead-capture', leadData);
    return response.data;
  }

  // =====================
  // CONVERSATION METHODS
  // =====================
  async getConversations(params?: {
    search?: string;
    status?: string;
    leadCaptured?: boolean;
    page?: number;
    pageSize?: number;
  }): Promise<any> {
    const response = await this.client.get('/api/Conversation', { params });
    return response.data;
  }

  async getConversationById(id: string): Promise<any> {
    const response = await this.client.get(`/api/Conversation/${id}`);
    return response.data;
  }

  async getConversationMessages(id: string, params?: {
    page?: number;
    pageSize?: number;
  }): Promise<any> {
    const response = await this.client.get(`/api/Conversation/${id}/messages`, { params });
    return response.data;
  }

  async updateConversation(id: string, updateData: any): Promise<any> {
    const response = await this.client.patch(`/api/Conversation/${id}`, updateData);
    return response.data;
  }

  async deleteConversation(id: string): Promise<any> {
    const response = await this.client.delete(`/api/Conversation/${id}`);
    return response.data;
  }

  async exportConversations(params?: {
    format?: string;
    status?: string;
    leadCaptured?: boolean;
  }): Promise<Blob> {
    const response = await this.client.get('/api/Conversation/export', {
      params,
      responseType: 'blob',
    });
    return response.data;
  }

  // =====================
  // PROPERTY METHODS
  // =====================
  async getProperties(params?: {
    search?: string;
    page?: number;
    pageSize?: number;
  }): Promise<any> {
    const response = await this.client.get('/api/Property', { params });
    return response.data;
  }

  async getPropertyById(id: number): Promise<any> {
    const response = await this.client.get(`/api/Property/${id}`);
    return response.data;
  }

  async createProperty(propertyData: any): Promise<any> {
    const response = await this.client.post('/api/Property', propertyData);
    return response.data;
  }

  async updateProperty(id: number, propertyData: any): Promise<any> {
    const response = await this.client.put(`/api/Property/${id}`, propertyData);
    return response.data;
  }

  async deleteProperty(id: number): Promise<any> {
    const response = await this.client.delete(`/api/Property/${id}`);
    return response.data;
  }

  async getPropertyStats(): Promise<any> {
    const response = await this.client.get('/api/Property/stats');
    return response.data;
  }

  async searchProperties(criteria: any): Promise<any> {
    const response = await this.client.post('/api/Property/search', criteria);
    return response.data;
  }

  async getFeaturedProperties(count: number = 6): Promise<any> {
    const response = await this.client.get(`/api/Property/featured?count=${count}`);
    return response.data;
  }

  async uploadPropertyImages(id: number, images: FormData): Promise<any> {
    const response = await this.client.post(`/api/Property/${id}/images`, images, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async getPropertyImages(id: number): Promise<string[]> {
    const response = await this.client.get(`/api/Property/${id}/images`);
    return response.data;
  }

  // =====================
  // HEALTH CHECK METHODS
  // =====================
  async healthCheck(): Promise<any> {
    const response = await this.client.get('/health');
    return response.data;
  }

  async openAIHealthCheck(): Promise<any> {
    const response = await this.client.get('/health/openai');
    return response.data;
  }

  // =====================
  // LEGACY METHODS (for backward compatibility)
  // =====================
  async getLeads(): Promise<ApiResponse<any[]>> {
    // This maps to conversations with lead captured
    const response = await this.client.get('/api/Conversation?leadCaptured=true');
    return { success: true, data: response.data.data || [] };
  }
}

// Export singleton instance
export const apiClient = new ApiClient();
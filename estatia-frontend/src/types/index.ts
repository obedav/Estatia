// User and Authentication Types
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    refreshToken: string;
    expiresAt: string;
    user: User;
  };
  errors: string[];
}

// Property Types
export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  address: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  propertyType: string;
  status: 'active' | 'sold' | 'pending';
  images: string[];
  createdAt: string;
  updatedAt: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
  sessionId: string;
}

export interface ChatSession {
  id: string;
  userId: number;
  startedAt: string;
  lastMessageAt: string;
  leadCaptured: boolean;
}

// Lead Types
export interface Lead {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  sessionId: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
}

// Dashboard Types
export interface DashboardStats {
  totalProperties: number;
  totalLeads: number;
  totalConversations: number;
  leadConversionRate: number;
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: 'lead' | 'conversation' | 'property';
  description: string;
  timestamp: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: string[];
}
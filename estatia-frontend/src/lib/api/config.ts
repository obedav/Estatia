export const API_CONFIG = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7034',
  timeout: 10000,
} as const;

export const getAuthHeaders = (): HeadersInit => {
  if (typeof window === 'undefined') return {};
  
  // Change 'token' to 'auth_token' to match apiClient
  const token = localStorage.getItem('auth_token'); // ✅ Fixed!
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};
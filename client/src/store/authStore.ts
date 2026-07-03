import { create } from 'zustand';
import { User } from '@estatehub/shared';
import api, { ensureCsrfToken } from '../services/api/axios';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  login: (credentials: { email: string; password: string; role?: string }) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      await ensureCsrfToken();
      const response = await api.post('/auth/login', credentials);
      const { user } = response.data;
      
      set({ user, token: null, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      const data = error.response?.data;
      let errorMessage = data?.message || 'Login failed. Please check credentials.';
      if (data?.errors && data.errors.length > 0) {
        errorMessage = data.errors[0].message;
      }
      set({
        error: errorMessage,
        isLoading: false,
      });
      throw error;
    }
  },

  register: async (data) => {
    set({ isLoading: true, error: null });
    try {
      await ensureCsrfToken();
      const response = await api.post('/auth/register', data);
      const { user } = response.data;
      
      set({ user, token: null, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      const data = error.response?.data;
      let errorMessage = data?.message || 'Registration failed. Try again.';
      if (data?.errors && data.errors.length > 0) {
        errorMessage = data.errors[0].message;
      }
      set({
        error: errorMessage,
        isLoading: false,
      });
      throw error;
    }
  },

  logout: () => {
    set({ user: null, token: null, isAuthenticated: false, error: null });
  },

  checkAuth: async () => {
    set({ isLoading: true, error: null });
    try {
      await ensureCsrfToken();
      const response = await api.get('/auth/me');
      set({ user: response.data, token: null, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ user: null, token: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { AuthState, AdminProfile, LoginCredentials, AuthResponse } from '@/types';
import { apiClient } from '@/lib/api-client';
import { config } from '@/lib/config';
import { ErrorHandler } from '@/lib/error-handler';

// Auth Context Types
interface AuthContextType {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
}

// Auth Actions
type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { admin: AdminProfile; token: string } }
  | { type: 'AUTH_FAILURE'; payload: string }
  | { type: 'AUTH_LOGOUT' }
  | { type: 'SET_LOADING'; payload: boolean };

// Auth Reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'AUTH_START':
      return {
        ...state,
        loading: true,
      };
    case 'AUTH_SUCCESS':
      return {
        isAuthenticated: true,
        admin: action.payload.admin,
        token: action.payload.token,
        loading: false,
      };
    case 'AUTH_FAILURE':
      return {
        isAuthenticated: false,
        admin: null,
        token: null,
        loading: false,
      };
    case 'AUTH_LOGOUT':
      return {
        isAuthenticated: false,
        admin: null,
        token: null,
        loading: false,
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    default:
      return state;
  }
}

// Initial state
const initialState: AuthState = {
  isAuthenticated: false,
  admin: null,
  token: null,
  loading: true,
};

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider Component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check authentication status on mount
  const checkAuthStatus = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const token = apiClient.getToken();
      if (!token) {
        dispatch({ type: 'AUTH_FAILURE', payload: 'No token found' });
        return;
      }

      // Verify token with backend
      const response = await apiClient.get<AdminProfile>('/auth/profile');
      
      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          admin: response.data,
          token,
        },
      });
    } catch (error) {
      console.error('Auth check failed:', error);
      apiClient.clearToken();
      dispatch({ type: 'AUTH_FAILURE', payload: 'Authentication failed' });
    }
  }, []);

  // Login function
  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      dispatch({ type: 'AUTH_START' });

      const response = await apiClient.post<AuthResponse>('/auth/login', credentials, {
        skipAuth: true,
      });

      const { accessToken, refreshToken, admin } = response.data;

      // Store tokens
      apiClient.setToken(accessToken);
      if (typeof window !== 'undefined') {
        localStorage.setItem(config.refreshTokenStorageKey, refreshToken);
      }

      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          admin,
          token: accessToken,
        },
      });
    } catch (error) {
      const errorMessage = ErrorHandler.getErrorMessage(error);
      dispatch({ type: 'AUTH_FAILURE', payload: errorMessage });
      throw error;
    }
  }, []);

  // Logout function
  const logout = useCallback(async () => {
    try {
      // Call logout endpoint to invalidate tokens on server
      await apiClient.post('/auth/logout');
    } catch (error) {
      // Continue with logout even if server call fails
      console.error('Logout API call failed:', error);
    } finally {
      // Clear local storage and state
      apiClient.clearToken();
      dispatch({ type: 'AUTH_LOGOUT' });
      
      // Redirect to login page
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
  }, []);

  // Refresh token function
  const refreshToken = useCallback(async () => {
    try {
      if (typeof window === 'undefined') return;
      
      const refreshToken = localStorage.getItem(config.refreshTokenStorageKey);
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await apiClient.post<AuthResponse>('/auth/refresh', {
        refreshToken,
      }, {
        skipAuth: true,
      });

      const { accessToken, refreshToken: newRefreshToken, admin } = response.data;

      // Update tokens
      apiClient.setToken(accessToken);
      localStorage.setItem(config.refreshTokenStorageKey, newRefreshToken);

      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          admin,
          token: accessToken,
        },
      });
    } catch (error) {
      console.error('Token refresh failed:', error);
      apiClient.clearToken();
      dispatch({ type: 'AUTH_FAILURE', payload: 'Session expired' });
      
      // Redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw error;
    }
  }, []);

  // Check auth status on mount
  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  // Set up session timeout
  useEffect(() => {
    if (!state.isAuthenticated) return;

    const timeoutId = setTimeout(() => {
      logout();
    }, config.sessionTimeout);

    return () => clearTimeout(timeoutId);
  }, [state.isAuthenticated, logout]);

  // Set up token refresh interval
  useEffect(() => {
    if (!state.isAuthenticated) return;

    const refreshInterval = setInterval(() => {
      refreshToken().catch(() => {
        // Token refresh failed, user will be logged out
      });
    }, config.tokenRefreshBuffer);

    return () => clearInterval(refreshInterval);
  }, [state.isAuthenticated, refreshToken]);

  const contextValue: AuthContextType = {
    state,
    login,
    logout,
    refreshToken,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Hook for checking if user is authenticated
export function useIsAuthenticated(): boolean {
  const { state } = useAuth();
  return state.isAuthenticated;
}

// Hook for getting current admin profile
export function useCurrentAdmin(): AdminProfile | null {
  const { state } = useAuth();
  return state.admin;
}

// Hook for auth loading state
export function useAuthLoading(): boolean {
  const { state } = useAuth();
  return state.loading;
}
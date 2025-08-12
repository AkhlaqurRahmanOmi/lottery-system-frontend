import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { config } from './config';
import { ApiResponse, ApiError } from '@/types';
import { retry } from './utils';

export interface RequestOptions extends AxiosRequestConfig {
  skipAuth?: boolean;
  skipRetry?: boolean;
}

export class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor(baseURL: string = config.apiBaseUrl) {
    this.client = axios.create({
      baseURL,
      timeout: config.apiTimeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        if (this.token && !config.headers.skipAuth) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      async (error) => {
        const originalRequest = error.config;

        // Handle 401 errors (token expired)
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
            await this.refreshToken();
            return this.client(originalRequest);
          } catch (refreshError) {
            // Redirect to login or handle auth failure
            this.clearToken();
            if (typeof window !== 'undefined') {
              window.location.href = '/login';
            }
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem(config.tokenStorageKey, token);
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem(config.tokenStorageKey);
      localStorage.removeItem(config.refreshTokenStorageKey);
    }
  }

  getToken(): string | null {
    if (this.token) return this.token;
    
    if (typeof window !== 'undefined') {
      return localStorage.getItem(config.tokenStorageKey);
    }
    
    return null;
  }

  private async refreshToken(): Promise<void> {
    if (typeof window === 'undefined') return;
    
    const refreshToken = localStorage.getItem(config.refreshTokenStorageKey);
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const response = await this.client.post('/auth/refresh', {
        refreshToken,
      }, {
        headers: { skipAuth: true }
      });

      const { accessToken, refreshToken: newRefreshToken } = response.data.data;
      
      this.setToken(accessToken);
      localStorage.setItem(config.refreshTokenStorageKey, newRefreshToken);
    } catch (error) {
      this.clearToken();
      throw error;
    }
  }

  async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const requestFn = async (): Promise<ApiResponse<T>> => {
      try {
        const response = await this.client.request({
          url: endpoint,
          ...options,
        });

        return response.data as ApiResponse<T>;
      } catch (error: any) {
        if (error.response?.data) {
          throw error.response.data as ApiError;
        }
        
        // Network or other errors
        throw {
          success: false,
          statusCode: error.response?.status || 500,
          error: {
            code: 'NETWORK_ERROR',
            message: error.message || 'Network error occurred',
          },
          meta: {
            timestamp: new Date().toISOString(),
            traceId: 'unknown',
            version: config.appVersion,
          },
        } as ApiError;
      }
    };

    if (options.skipRetry) {
      return requestFn();
    }

    return retry(requestFn, config.apiRetryAttempts, config.apiRetryDelay);
  }

  // Convenience methods
  async get<T>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'POST', data });
  }

  async put<T>(endpoint: string, data?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'PUT', data });
  }

  async patch<T>(endpoint: string, data?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'PATCH', data });
  }

  async delete<T>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Initialize token from localStorage on client side
if (typeof window !== 'undefined') {
  const token = localStorage.getItem(config.tokenStorageKey);
  if (token) {
    apiClient.setToken(token);
  }
}
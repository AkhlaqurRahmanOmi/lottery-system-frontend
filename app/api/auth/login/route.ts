import { NextRequest, NextResponse } from 'next/server';
import { LoginCredentials, AuthResponse, ApiResponse } from '@/types';

// This is a mock implementation for testing
// In a real application, this would connect to your backend API
export async function POST(request: NextRequest) {
  try {
    const credentials: LoginCredentials = await request.json();

    // Mock authentication - replace with actual backend call
    if (credentials.username === 'admin' && credentials.password === 'password') {
      const mockAuthResponse: AuthResponse = {
        accessToken: 'mock-jwt-token-' + Date.now(),
        refreshToken: 'mock-refresh-token-' + Date.now(),
        admin: {
          id: 1,
          username: credentials.username,
          email: 'admin@example.com',
          role: 'ADMIN',
          lastLogin: new Date().toISOString(),
        },
        expiresIn: 3600,
      };

      const response: ApiResponse<AuthResponse> = {
        success: true,
        statusCode: 200,
        message: 'Login successful',
        data: mockAuthResponse,
        meta: {
          timestamp: new Date().toISOString(),
          traceId: 'auth-login-' + Date.now(),
          version: '1.0.0',
        },
      };

      return NextResponse.json(response);
    } else {
      return NextResponse.json(
        {
          success: false,
          statusCode: 401,
          error: {
            code: 'INVALID_CREDENTIALS',
            message: 'Invalid username or password',
          },
          meta: {
            timestamp: new Date().toISOString(),
            traceId: 'auth-login-error-' + Date.now(),
            version: '1.0.0',
          },
        },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        statusCode: 500,
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Internal server error',
        },
        meta: {
          timestamp: new Date().toISOString(),
          traceId: 'auth-login-error-' + Date.now(),
          version: '1.0.0',
        },
      },
      { status: 500 }
    );
  }
}
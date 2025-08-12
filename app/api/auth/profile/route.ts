import { NextRequest, NextResponse } from 'next/server';
import { AdminProfile, ApiResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          statusCode: 401,
          error: {
            code: 'UNAUTHORIZED',
            message: 'Authentication required',
          },
          meta: {
            timestamp: new Date().toISOString(),
            traceId: 'auth-profile-error-' + Date.now(),
            version: '1.0.0',
          },
        },
        { status: 401 }
      );
    }

    // Mock profile data - in a real app, decode JWT and fetch from database
    const mockProfile: AdminProfile = {
      id: 1,
      username: 'admin',
      email: 'admin@example.com',
      role: 'ADMIN',
      lastLogin: new Date().toISOString(),
    };

    const response: ApiResponse<AdminProfile> = {
      success: true,
      statusCode: 200,
      message: 'Profile retrieved successfully',
      data: mockProfile,
      meta: {
        timestamp: new Date().toISOString(),
        traceId: 'auth-profile-' + Date.now(),
        version: '1.0.0',
      },
    };

    return NextResponse.json(response);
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
          traceId: 'auth-profile-error-' + Date.now(),
          version: '1.0.0',
        },
      },
      { status: 500 }
    );
  }
}
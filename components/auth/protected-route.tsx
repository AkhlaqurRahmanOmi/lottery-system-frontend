'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'ADMIN' | 'SUPER_ADMIN';
  redirectTo?: string;
  fallback?: React.ReactNode;
}

export default function ProtectedRoute({
  children,
  requiredRole,
  redirectTo = '/login',
  fallback,
}: ProtectedRouteProps) {
  const router = useRouter();
  const { state } = useAuth();

  useEffect(() => {
    // Redirect if not authenticated
    if (!state.loading && !state.isAuthenticated) {
      router.push(redirectTo);
      return;
    }

    // Check role requirements
    if (
      requiredRole &&
      state.admin &&
      state.admin.role !== requiredRole &&
      state.admin.role !== 'SUPER_ADMIN' // SUPER_ADMIN has access to everything
    ) {
      router.push('/admin/unauthorized');
      return;
    }
  }, [state.loading, state.isAuthenticated, state.admin, requiredRole, router, redirectTo]);

  // Show loading while checking authentication
  if (state.loading) {
    return (
      fallback || (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Authenticating...</p>
          </div>
        </div>
      )
    );
  }

  // Don't render children if not authenticated
  if (!state.isAuthenticated) {
    return null;
  }

  // Check role requirements
  if (
    requiredRole &&
    state.admin &&
    state.admin.role !== requiredRole &&
    state.admin.role !== 'SUPER_ADMIN'
  ) {
    return null;
  }

  return <>{children}</>;
}

// Higher-order component for protecting pages
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  options?: {
    requiredRole?: 'ADMIN' | 'SUPER_ADMIN';
    redirectTo?: string;
    fallback?: React.ReactNode;
  }
) {
  return function AuthenticatedComponent(props: P) {
    return (
      <ProtectedRoute {...options}>
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}
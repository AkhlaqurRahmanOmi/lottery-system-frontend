'use client';

import React from 'react';
import ProtectedRoute from '@/components/auth/protected-route';
import AdminLayout from '@/components/layout/admin-layout';

export default function AdminGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <AdminLayout>
        {children}
      </AdminLayout>
    </ProtectedRoute>
  );
}
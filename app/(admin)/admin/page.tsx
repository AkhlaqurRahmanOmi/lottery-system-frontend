'use client';

import React from 'react';
import Link from 'next/link';
import { useCurrentAdmin } from '@/contexts/auth-context';
import Card from '@/components/ui/card';
import Button from '@/components/ui/button';
import Breadcrumb from '@/components/layout/breadcrumb';
import DashboardStats from '@/components/admin/dashboard-stats';
import AdminProfile from '@/components/admin/admin-profile';

// Quick action icons
const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const EyeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.639 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.639 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const CogIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export default function AdminDashboard() {
  const admin = useCurrentAdmin();

  const breadcrumbItems = [
    { name: 'Dashboard', current: true },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Page header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back, {admin?.username}! Here's what's happening with your lottery system.
          </p>
        </div>
      </div>

      {/* Dashboard statistics */}
      <DashboardStats />

      {/* Quick actions and admin profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick actions */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/admin/coupons/generate">
                <Button
                  variant="secondary"
                  className="w-full justify-start h-auto p-4 text-left"
                >
                  <div className="flex items-center space-x-3">
                    <PlusIcon className="h-6 w-6 text-blue-600" />
                    <div>
                      <div className="font-medium">Generate Coupons</div>
                      <div className="text-sm text-gray-500">Create new coupon codes</div>
                    </div>
                  </div>
                </Button>
              </Link>

              <Link href="/admin/submissions">
                <Button
                  variant="secondary"
                  className="w-full justify-start h-auto p-4 text-left"
                >
                  <div className="flex items-center space-x-3">
                    <EyeIcon className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="font-medium">View Submissions</div>
                      <div className="text-sm text-gray-500">Review user submissions</div>
                    </div>
                  </div>
                </Button>
              </Link>

              <Link href="/admin/rewards">
                <Button
                  variant="secondary"
                  className="w-full justify-start h-auto p-4 text-left"
                >
                  <div className="flex items-center space-x-3">
                    <CogIcon className="h-6 w-6 text-purple-600" />
                    <div>
                      <div className="font-medium">Manage Rewards</div>
                      <div className="text-sm text-gray-500">Configure reward accounts</div>
                    </div>
                  </div>
                </Button>
              </Link>

              <Link href="/admin/analytics">
                <Button
                  variant="secondary"
                  className="w-full justify-start h-auto p-4 text-left"
                >
                  <div className="flex items-center space-x-3">
                    <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                    </svg>
                    <div>
                      <div className="font-medium">View Analytics</div>
                      <div className="text-sm text-gray-500">Detailed reports and insights</div>
                    </div>
                  </div>
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Admin profile */}
        <div>
          <AdminProfile />
        </div>
      </div>

      {/* System overview */}
      <Card className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">System Overview</h3>
        <div className="prose prose-sm text-gray-600">
          <p>
            The Lottery Management System allows you to create and manage coupon campaigns, 
            track user submissions, and distribute rewards efficiently. Use the navigation 
            menu to access different sections of the system.
          </p>
          <ul className="mt-4 space-y-2">
            <li><strong>Coupons:</strong> Generate single or batch coupon codes with customizable settings</li>
            <li><strong>Submissions:</strong> Review user submissions and assign rewards to participants</li>
            <li><strong>Rewards:</strong> Manage reward accounts and track distribution</li>
            <li><strong>Analytics:</strong> View detailed reports and system performance metrics</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
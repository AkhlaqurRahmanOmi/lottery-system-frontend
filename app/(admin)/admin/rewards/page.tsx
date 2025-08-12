'use client';

import React from 'react';
import Breadcrumb from '@/components/layout/breadcrumb';

export default function RewardsPage() {
  const breadcrumbItems = [
    { name: 'Rewards', current: true },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="md:flex md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Reward Management
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage reward accounts and track distribution.
          </p>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <p className="text-gray-600">
          Reward management functionality will be implemented in a future task.
        </p>
      </div>
    </div>
  );
}
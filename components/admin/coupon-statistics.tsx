'use client';

import React from 'react';
import { useApi } from '@/hooks/use-api';
import { couponsApi } from '@/lib/api/coupons';
import type { CouponStatistics } from '@/types';
import Card from '@/components/ui/card';
import LoadingSpinner from '@/components/ui/loading-spinner';
import Button from '@/components/ui/button';

interface CouponStatisticsProps {
  refreshTrigger?: number;
}

// Simple chart components (in a real app, you'd use a library like Chart.js or Recharts)
const ProgressBar = ({ value, max, color, label }: {
  value: number;
  max: number;
  color: string;
  label: string;
}) => {
  const percentage = max > 0 ? (value / max) * 100 : 0;

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium">{value}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
};

const DonutChart = ({ data, title }: {
  data: Array<{ label: string; value: number; color: string }>;
  title: string;
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-medium text-gray-900 text-center">{title}</h4>
      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          {/* Simple donut chart representation */}
          <div className="absolute inset-0 rounded-full border-8 border-gray-200"></div>
          {data.map((item, index) => {
            const percentage = total > 0 ? (item.value / total) * 100 : 0;
            return (
              <div
                key={index}
                className={`absolute inset-0 rounded-full border-8 ${item.color} opacity-80`}
                style={{
                  clipPath: `polygon(50% 50%, 50% 0%, ${50 + percentage * 0.5}% 0%, ${50 + percentage * 0.5}% 100%, 50% 100%)`,
                  transform: `rotate(${index * 90}deg)`,
                }}
              />
            );
          })}
          <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">{total}</div>
              <div className="text-xs text-gray-500">Total</div>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${item.color}`} />
              <span className="text-gray-600">{item.label}</span>
            </div>
            <span className="font-medium">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function CouponStatistics({ refreshTrigger }: CouponStatisticsProps) {
  const {
    data: statistics,
    loading,
    error,
    execute: refreshStats,
  } = useApi(couponsApi.getStatistics, { immediate: true });

  // Refresh when trigger changes
  React.useEffect(() => {
    if (refreshTrigger) {
      refreshStats();
    }
  }, [refreshTrigger, refreshStats]);

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" text="Loading statistics..." />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center space-y-4">
          <div className="text-red-600">Failed to load statistics</div>
          <Button variant="secondary" onClick={refreshStats}>
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  if (!statistics) {
    return (
      <Card className="p-6">
        <div className="text-center text-gray-500">No statistics available</div>
      </Card>
    );
  }

  const statusData = [
    { label: 'Active', value: statistics.active, color: 'bg-green-500' },
    { label: 'Redeemed', value: statistics.redeemed, color: 'bg-blue-500' },
    { label: 'Expired', value: statistics.expired, color: 'bg-yellow-500' },
    { label: 'Deactivated', value: statistics.deactivated, color: 'bg-red-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">Total Coupons</p>
              <p className="text-2xl font-bold text-gray-900">{statistics.total.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">Active Coupons</p>
              <p className="text-2xl font-bold text-green-600">{statistics.active.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">Redeemed</p>
              <p className="text-2xl font-bold text-blue-600">{statistics.redeemed.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">Redemption Rate</p>
              <p className="text-2xl font-bold text-purple-600">
                {(statistics.redemptionRate * 100).toFixed(1)}%
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <Card className="p-6">
          <DonutChart
            data={statusData}
            title="Coupon Status Distribution"
          />
        </Card>

        {/* Status Breakdown */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Breakdown</h3>
          <div className="space-y-4">
            <ProgressBar
              value={statistics.active}
              max={statistics.total}
              color="bg-green-500"
              label="Active"
            />
            <ProgressBar
              value={statistics.redeemed}
              max={statistics.total}
              color="bg-blue-500"
              label="Redeemed"
            />
            <ProgressBar
              value={statistics.expired}
              max={statistics.total}
              color="bg-yellow-500"
              label="Expired"
            />
            <ProgressBar
              value={statistics.deactivated}
              max={statistics.total}
              color="bg-red-500"
              label="Deactivated"
            />
          </div>
        </Card>
      </div>

      {/* Batch Statistics */}
      {statistics.batchStats && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Batch Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {statistics.batchStats.totalBatches}
              </div>
              <div className="text-sm text-gray-600">Total Batches</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {statistics.batchStats.activeBatches}
              </div>
              <div className="text-sm text-gray-600">Active Batches</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">
                {statistics.batchStats.averageCouponsPerBatch.toFixed(1)}
              </div>
              <div className="text-sm text-gray-600">Avg Coupons/Batch</div>
            </div>
          </div>
        </Card>
      )}

      {/* Recent Activity */}
      {statistics.recentActivity && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {statistics.recentActivity.generatedToday}
              </div>
              <div className="text-sm text-gray-600">Generated Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {statistics.recentActivity.redeemedToday}
              </div>
              <div className="text-sm text-gray-600">Redeemed Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">
                {statistics.recentActivity.generatedThisWeek}
              </div>
              <div className="text-sm text-gray-600">Generated This Week</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">
                {statistics.recentActivity.redeemedThisWeek}
              </div>
              <div className="text-sm text-gray-600">Redeemed This Week</div>
            </div>
          </div>
        </Card>
      )}

      {/* Refresh Button */}
      <div className="flex justify-center">
        <Button variant="secondary" onClick={refreshStats} loading={loading}>
          Refresh Statistics
        </Button>
      </div>
    </div>
  );
}
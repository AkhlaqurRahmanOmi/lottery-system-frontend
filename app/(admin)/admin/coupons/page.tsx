'use client';

import React, { useState } from 'react';
import Breadcrumb from '@/components/layout/breadcrumb';
import Button from '@/components/ui/button';
import CouponGenerator from '@/components/admin/coupon-generator';
import CouponList from '@/components/admin/coupon-list';
import BatchManager from '@/components/admin/batch-manager';
import CouponExporter from '@/components/admin/coupon-exporter';
import CouponStatistics from '@/components/admin/coupon-statistics';

type TabType = 'overview' | 'generate' | 'list' | 'batches' | 'statistics';

export default function CouponsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showExporter, setShowExporter] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const breadcrumbItems = [
    { name: 'Coupons', current: true },
  ];

  const tabs = [
    { id: 'overview' as TabType, name: 'Overview', icon: '📊' },
    { id: 'generate' as TabType, name: 'Generate', icon: '➕' },
    { id: 'list' as TabType, name: 'Coupon List', icon: '📋' },
    { id: 'batches' as TabType, name: 'Batches', icon: '📦' },
    { id: 'statistics' as TabType, name: 'Statistics', icon: '📈' },
  ];

  const handleCouponGenerated = () => {
    // Refresh all components when new coupons are generated
    setRefreshTrigger(prev => prev + 1);
    // Switch to list view to see the new coupons
    setActiveTab('list');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CouponGenerator onSuccess={handleCouponGenerated} />
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button
                      variant="secondary"
                      onClick={() => setActiveTab('generate')}
                      className="w-full bg-white text-blue-600 hover:bg-gray-100"
                    >
                      Generate New Coupons
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => setActiveTab('list')}
                      className="w-full bg-white text-blue-600 hover:bg-gray-100"
                    >
                      View All Coupons
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => setShowExporter(true)}
                      className="w-full bg-white text-blue-600 hover:bg-gray-100"
                    >
                      Export Coupons
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <CouponStatistics refreshTrigger={refreshTrigger} />
          </div>
        );
      case 'generate':
        return <CouponGenerator onSuccess={handleCouponGenerated} />;
      case 'list':
        return <CouponList refreshTrigger={refreshTrigger} />;
      case 'batches':
        return <BatchManager refreshTrigger={refreshTrigger} />;
      case 'statistics':
        return <CouponStatistics refreshTrigger={refreshTrigger} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="md:flex md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Coupon Management
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Generate and manage coupon codes for your lottery campaigns.
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <Button
            variant="secondary"
            onClick={() => setShowExporter(true)}
          >
            Export Coupons
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {renderTabContent()}
      </div>

      {/* Export Modal */}
      <CouponExporter
        isOpen={showExporter}
        onClose={() => setShowExporter(false)}
      />
    </div>
  );
}
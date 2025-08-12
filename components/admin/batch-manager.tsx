'use client';

import React, { useState } from 'react';
import { useApi } from '@/hooks/use-api';
import { couponsApi } from '@/lib/api/coupons';
import type { BatchStatistics } from '@/types';
import DataTable, { DataTableColumn } from '@/components/ui/data-table';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import Modal from '@/components/ui/modal';
import { toast } from '@/components/ui/toast';

interface BatchManagerProps {
  refreshTrigger?: number;
}

export default function BatchManager({ refreshTrigger }: BatchManagerProps) {
  const [selectedBatch, setSelectedBatch] = useState<BatchStatistics | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);

  const {
    data: batches,
    loading,
    error,
    execute: refreshBatches,
  } = useApi(couponsApi.getBatches, { immediate: true });

  const deactivateMutation = useApi(() => 
    selectedBatch ? couponsApi.deactivateBatch(selectedBatch.batchId) : Promise.reject('No batch selected'),
    {
      onSuccess: () => {
        toast.success('Batch deactivated successfully');
        setShowDeactivateModal(false);
        setSelectedBatch(null);
        refreshBatches();
      },
      onError: (error) => {
        toast.error(`Failed to deactivate batch: ${error}`);
      },
    }
  );

  // Refresh when trigger changes
  React.useEffect(() => {
    if (refreshTrigger) {
      refreshBatches();
    }
  }, [refreshTrigger, refreshBatches]);

  const handleRowClick = (batch: BatchStatistics) => {
    setSelectedBatch(batch);
    setShowDetails(true);
  };

  const handleDeactivate = (batch: BatchStatistics) => {
    setSelectedBatch(batch);
    setShowDeactivateModal(true);
  };

  const columns: DataTableColumn<BatchStatistics>[] = [
    {
      key: 'batchId',
      label: 'Batch ID',
      sortable: true,
      render: (value) => (
        <span className="font-mono text-sm font-medium">{value}</span>
      ),
    },
    {
      key: 'batchName',
      label: 'Batch Name',
      sortable: true,
      render: (value) => value || '-',
    },
    {
      key: 'totalCoupons',
      label: 'Total Coupons',
      sortable: true,
      align: 'center',
    },
    {
      key: 'activeCoupons',
      label: 'Active',
      sortable: true,
      align: 'center',
      render: (value) => (
        <span className="text-green-600 font-medium">{value}</span>
      ),
    },
    {
      key: 'redeemedCoupons',
      label: 'Redeemed',
      sortable: true,
      align: 'center',
      render: (value) => (
        <span className="text-blue-600 font-medium">{value}</span>
      ),
    },
    {
      key: 'expiredCoupons',
      label: 'Expired',
      sortable: true,
      align: 'center',
      render: (value) => (
        <span className="text-yellow-600 font-medium">{value}</span>
      ),
    },
    {
      key: 'deactivatedCoupons',
      label: 'Deactivated',
      sortable: true,
      align: 'center',
      render: (value) => (
        <span className="text-red-600 font-medium">{value}</span>
      ),
    },
    {
      key: 'redemptionRate',
      label: 'Redemption Rate',
      sortable: true,
      align: 'center',
      render: (value) => (
        <span className="font-medium">{(value * 100).toFixed(1)}%</span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'batchId',
      label: 'Actions',
      render: (_, batch) => (
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleRowClick(batch)}
          >
            View
          </Button>
          {batch.activeCoupons > 0 && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => handleDeactivate(batch)}
            >
              Deactivate
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <Card className="p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Batch Management</h3>
            <Button variant="secondary" onClick={refreshBatches}>
              Refresh
            </Button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Summary Cards */}
          {batches && batches.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {batches.length}
                </div>
                <div className="text-sm text-blue-800">Total Batches</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {batches.filter(b => b.activeCoupons > 0).length}
                </div>
                <div className="text-sm text-green-800">Active Batches</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {batches.reduce((sum, b) => sum + b.totalCoupons, 0)}
                </div>
                <div className="text-sm text-purple-800">Total Coupons</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {batches.length > 0 
                    ? ((batches.reduce((sum, b) => sum + b.redemptionRate, 0) / batches.length) * 100).toFixed(1)
                    : 0}%
                </div>
                <div className="text-sm text-orange-800">Avg Redemption Rate</div>
              </div>
            </div>
          )}

          {/* Data Table */}
          <DataTable
            data={batches || []}
            columns={columns}
            loading={loading}
            onRowClick={handleRowClick}
            emptyMessage="No batches found"
          />
        </div>
      </Card>

      {/* Batch Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="Batch Details"
        size="lg"
      >
        {selectedBatch && (
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Batch ID</label>
                <p className="mt-1 text-sm font-mono bg-gray-100 p-2 rounded">
                  {selectedBatch.batchId}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Batch Name</label>
                <p className="mt-1 text-sm text-gray-900">
                  {selectedBatch.batchName || 'No name'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Created At</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(selectedBatch.createdAt).toLocaleString()}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Created By</label>
                <p className="mt-1 text-sm text-gray-900">
                  User ID: {selectedBatch.createdBy}
                </p>
              </div>
            </div>

            {/* Statistics */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Statistics</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {selectedBatch.totalCoupons}
                  </div>
                  <div className="text-sm text-gray-600">Total Coupons</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {selectedBatch.activeCoupons}
                  </div>
                  <div className="text-sm text-green-800">Active</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {selectedBatch.redeemedCoupons}
                  </div>
                  <div className="text-sm text-blue-800">Redeemed</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {selectedBatch.expiredCoupons}
                  </div>
                  <div className="text-sm text-yellow-800">Expired</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {selectedBatch.deactivatedCoupons}
                  </div>
                  <div className="text-sm text-red-800">Deactivated</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {(selectedBatch.redemptionRate * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm text-purple-800">Redemption Rate</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-3">
              {selectedBatch.activeCoupons > 0 && (
                <Button
                  variant="danger"
                  onClick={() => {
                    setShowDetails(false);
                    handleDeactivate(selectedBatch);
                  }}
                >
                  Deactivate Batch
                </Button>
              )}
              <Button onClick={() => setShowDetails(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Deactivate Confirmation Modal */}
      <Modal
        isOpen={showDeactivateModal}
        onClose={() => setShowDeactivateModal(false)}
        title="Confirm Batch Deactivation"
        size="md"
      >
        {selectedBatch && (
          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">
                    Warning: This will deactivate all active coupons in this batch
                  </h3>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              Are you sure you want to deactivate the batch{' '}
              <span className="font-mono font-medium">{selectedBatch.batchId}</span>
              {selectedBatch.batchName && (
                <span> ({selectedBatch.batchName})</span>
              )}?
            </p>

            <div className="bg-gray-50 p-4 rounded-md">
              <div className="text-sm text-gray-700">
                <p><strong>This will deactivate:</strong></p>
                <ul className="mt-2 list-disc list-inside space-y-1">
                  <li>{selectedBatch.activeCoupons} active coupons</li>
                  <li>All future redemptions for this batch</li>
                </ul>
                <p className="mt-2 text-red-600 font-medium">
                  This action cannot be undone.
                </p>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <Button
                variant="secondary"
                onClick={() => setShowDeactivateModal(false)}
                disabled={deactivateMutation.loading}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => deactivateMutation.execute()}
                loading={deactivateMutation.loading}
              >
                Deactivate Batch
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useApi, usePaginatedApi } from '@/hooks/use-api';
import { couponsApi } from '@/lib/api/coupons';
import { Coupon, CouponListParams } from '@/types';
import DataTable, { DataTableColumn } from '@/components/ui/data-table';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import Select from '@/components/forms/select';
import Card from '@/components/ui/card';
import Modal from '@/components/ui/modal';
import { toast } from '@/components/ui/toast';
import { useDebounce } from '@/hooks/use-debounce';

interface CouponListProps {
  refreshTrigger?: number;
  onCouponSelect?: (coupon: Coupon) => void;
}

export default function CouponList({ refreshTrigger, onCouponSelect }: CouponListProps) {
  const [filters, setFilters] = useState<CouponListParams>({
    search: '',
    status: '',
    batchId: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);

  // Debounce search input
  const debouncedSearch = useDebounce(filters.search, 300);

  // Update filters when debounced search changes
  const effectiveFilters = useMemo(() => ({
    ...filters,
    search: debouncedSearch,
  }), [filters, debouncedSearch]);

  const {
    data: coupons,
    loading,
    error,
    pagination,
    page,
    limit,
    goToPage,
    changeLimit,
    refresh,
  } = usePaginatedApi(
    (page, limit) => couponsApi.list({ 
      ...effectiveFilters, 
      page, 
      limit 
    }),
    1,
    25
  );

  // Refresh when trigger changes
  useEffect(() => {
    if (refreshTrigger) {
      refresh();
    }
  }, [refreshTrigger, refresh]);

  const deactivateMutation = useApi(() => 
    selectedCoupon ? couponsApi.deactivate(selectedCoupon.id) : Promise.reject('No coupon selected'),
    {
      onSuccess: () => {
        toast.success('Coupon deactivated successfully');
        setShowDeactivateModal(false);
        setSelectedCoupon(null);
        refresh();
      },
      onError: (error) => {
        toast.error(`Failed to deactivate coupon: ${error}`);
      },
    }
  );

  const handleFilterChange = (key: keyof CouponListParams, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSort = (column: string, direction: 'asc' | 'desc') => {
    setFilters(prev => ({ ...prev, sortBy: column, sortOrder: direction }));
  };

  const handleRowClick = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    if (onCouponSelect) {
      onCouponSelect(coupon);
    } else {
      setShowDetails(true);
    }
  };

  const handleDeactivate = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setShowDeactivateModal(true);
  };

  const handleExport = () => {
    // This would typically call the export API
    toast.info('Export functionality will be implemented');
  };

  const columns: DataTableColumn<Coupon>[] = [
    {
      key: 'couponCode',
      label: 'Coupon Code',
      sortable: true,
      render: (value) => (
        <span className="font-mono text-sm font-medium">{value}</span>
      ),
    },
    {
      key: 'batchId',
      label: 'Batch',
      sortable: true,
      render: (value) => value || '-',
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'ACTIVE' ? 'bg-green-100 text-green-800' :
          value === 'REDEEMED' ? 'bg-blue-100 text-blue-800' :
          value === 'EXPIRED' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'expiresAt',
      label: 'Expires',
      sortable: true,
      render: (value) => value ? new Date(value).toLocaleDateString() : 'No expiration',
    },
    {
      key: 'redeemedAt',
      label: 'Redeemed',
      sortable: true,
      render: (value) => value ? new Date(value).toLocaleDateString() : '-',
    },
    {
      key: 'id',
      label: 'Actions',
      render: (_, coupon) => (
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleRowClick(coupon)}
          >
            View
          </Button>
          {coupon.status === 'ACTIVE' && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => handleDeactivate(coupon)}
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
            <h3 className="text-lg font-semibold text-gray-900">Coupon List</h3>
            <Button variant="secondary" onClick={handleExport}>
              Export All
            </Button>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Input
                type="text"
                label=""
                placeholder="Search coupons..."
                value={filters.search || ''}
                onChange={(value) => handleFilterChange('search', value)}
              />
            </div>
            
            <div>
              <Select
                placeholder="Filter by status"
                value={filters.status || ''}
                onChange={(value) => handleFilterChange('status', value)}
                options={[
                  { value: '', label: 'All Statuses' },
                  { value: 'ACTIVE', label: 'Active' },
                  { value: 'REDEEMED', label: 'Redeemed' },
                  { value: 'EXPIRED', label: 'Expired' },
                  { value: 'DEACTIVATED', label: 'Deactivated' },
                ]}
              />
            </div>

            <div>
              <Input
                type="text"
                label=""
                placeholder="Filter by batch ID..."
                value={filters.batchId || ''}
                onChange={(value) => handleFilterChange('batchId', value)}
              />
            </div>

            <div>
              <Button
                variant="secondary"
                onClick={() => {
                  setFilters({
                    search: '',
                    status: '',
                    batchId: '',
                    sortBy: 'createdAt',
                    sortOrder: 'desc',
                  });
                }}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Data Table */}
          <DataTable
            data={coupons || []}
            columns={columns}
            loading={loading}
            pagination={{
              page,
              limit,
              total: pagination?.totalItems || 0,
              onPageChange: goToPage,
              onLimitChange: changeLimit,
            }}
            sorting={{
              column: filters.sortBy || 'createdAt',
              direction: filters.sortOrder || 'desc',
              onSort: handleSort,
            }}
            onRowClick={handleRowClick}
            emptyMessage="No coupons found"
          />
        </div>
      </Card>

      {/* Coupon Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="Coupon Details"
        size="md"
      >
        {selectedCoupon && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Coupon Code</label>
                <p className="mt-1 text-sm font-mono bg-gray-100 p-2 rounded">
                  {selectedCoupon.couponCode}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <p className="mt-1">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    selectedCoupon.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                    selectedCoupon.status === 'REDEEMED' ? 'bg-blue-100 text-blue-800' :
                    selectedCoupon.status === 'EXPIRED' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedCoupon.status}
                  </span>
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Batch ID</label>
                <p className="mt-1 text-sm text-gray-900">
                  {selectedCoupon.batchId || 'No batch'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Code Length</label>
                <p className="mt-1 text-sm text-gray-900">
                  {selectedCoupon.codeLength} characters
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Created At</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(selectedCoupon.createdAt).toLocaleString()}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Expires At</label>
                <p className="mt-1 text-sm text-gray-900">
                  {selectedCoupon.expiresAt 
                    ? new Date(selectedCoupon.expiresAt).toLocaleString()
                    : 'No expiration'
                  }
                </p>
              </div>
              {selectedCoupon.redeemedAt && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Redeemed At</label>
                    <p className="mt-1 text-sm text-gray-900">
                      {new Date(selectedCoupon.redeemedAt).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Redeemed By</label>
                    <p className="mt-1 text-sm text-gray-900">
                      User ID: {selectedCoupon.redeemedBy}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end space-x-3">
              {selectedCoupon.status === 'ACTIVE' && (
                <Button
                  variant="danger"
                  onClick={() => {
                    setShowDetails(false);
                    handleDeactivate(selectedCoupon);
                  }}
                >
                  Deactivate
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
        title="Confirm Deactivation"
        size="sm"
      >
        {selectedCoupon && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Are you sure you want to deactivate the coupon code{' '}
              <span className="font-mono font-medium">{selectedCoupon.couponCode}</span>?
              This action cannot be undone.
            </p>
            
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
                Deactivate
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
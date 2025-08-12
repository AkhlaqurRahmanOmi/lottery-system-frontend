'use client';

import React, { useState } from 'react';
import { useForm } from '@/hooks/use-form';
import { useApi } from '@/hooks/use-api';
import { couponsApi } from '@/lib/api/coupons';
import type { CouponExportDto } from '@/types';
import { exportSchema, ExportFormData } from '@/lib/validations';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import Select from '@/components/forms/select';
import Checkbox from '@/components/forms/checkbox';
import FormField from '@/components/forms/form-field';
import Card from '@/components/ui/card';
import Modal from '@/components/ui/modal';
import { toast } from '@/components/ui/toast';

interface CouponExporterProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CouponExporter({ isOpen, onClose }: CouponExporterProps) {
  const [isExporting, setIsExporting] = useState(false);

  const form = useForm<ExportFormData & {
    status?: string;
    batchId?: string;
    includeBatchInfo?: boolean;
  }>({
    initialValues: {
      format: 'CSV',
      dateFrom: '',
      dateTo: '',
      includeMetadata: false,
      status: '',
      batchId: '',
      includeBatchInfo: true,
    },
    validationSchema: exportSchema,
    onSubmit: async (values) => {
      setIsExporting(true);
      try {
        // Convert form values to API format
        const exportData: CouponExportDto = {
          format: values.format.toLowerCase() as 'csv' | 'pdf',
          status: values.status || undefined,
          batchId: values.batchId || undefined,
          createdFrom: values.dateFrom || undefined,
          createdTo: values.dateTo || undefined,
          includeBatchInfo: values.includeBatchInfo,
        };

        const response = await couponsApi.export(exportData);
        
        // Handle the export response
        if (response.data) {
          // If the API returns a download URL
          if (typeof response.data === 'string' && response.data.startsWith('http')) {
            window.open(response.data, '_blank');
          } else {
            // If the API returns file content, create a blob and download
            const blob = new Blob([response.data], { 
              type: values.format === 'CSV' ? 'text/csv' : 'application/pdf' 
            });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `coupons-export-${new Date().toISOString().split('T')[0]}.${values.format.toLowerCase()}`;
            a.click();
            window.URL.revokeObjectURL(url);
          }
          
          toast.success('Export completed successfully');
          onClose();
        }
      } catch (error) {
        toast.error(`Export failed: ${error}`);
      } finally {
        setIsExporting(false);
      }
    },
  });

  const handleQuickExport = async (format: 'csv' | 'pdf', filters?: Partial<CouponExportDto>) => {
    setIsExporting(true);
    try {
      const exportData: CouponExportDto = {
        format,
        includeBatchInfo: true,
        ...filters,
      };

      const response = await couponsApi.export(exportData);
      
      if (response.data) {
        if (typeof response.data === 'string' && response.data.startsWith('http')) {
          window.open(response.data, '_blank');
        } else {
          const blob = new Blob([response.data], { 
            type: format === 'csv' ? 'text/csv' : 'application/pdf' 
          });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `coupons-${filters?.status || 'all'}-${new Date().toISOString().split('T')[0]}.${format}`;
          a.click();
          window.URL.revokeObjectURL(url);
        }
        
        toast.success('Export completed successfully');
      }
    } catch (error) {
      toast.error(`Export failed: ${error}`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Export Coupons"
      size="lg"
    >
      <div className="space-y-6">
        {/* Quick Export Options */}
        <Card className="p-4 bg-gray-50">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Quick Export</h4>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleQuickExport('csv')}
              disabled={isExporting}
              className="justify-center"
            >
              All Coupons (CSV)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleQuickExport('csv', { status: 'ACTIVE' })}
              disabled={isExporting}
              className="justify-center"
            >
              Active Only (CSV)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleQuickExport('csv', { status: 'REDEEMED' })}
              disabled={isExporting}
              className="justify-center"
            >
              Redeemed Only (CSV)
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleQuickExport('pdf')}
              disabled={isExporting}
              className="justify-center"
            >
              All Coupons (PDF)
            </Button>
          </div>
        </Card>

        {/* Custom Export Form */}
        <Card className="p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-4">Custom Export</h4>
          
          <form onSubmit={form.handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Export Format"
                required
                error={form.errors.format}
              >
                <Select
                  value={form.values.format}
                  onChange={(value) => form.setValue('format', value as 'CSV' | 'EXCEL' | 'PDF')}
                  options={[
                    { value: 'CSV', label: 'CSV (Comma Separated Values)' },
                    { value: 'PDF', label: 'PDF (Portable Document Format)' },
                  ]}
                  required
                />
              </FormField>

              <FormField
                label="Filter by Status"
                error={form.errors.status}
              >
                <Select
                  placeholder="All statuses"
                  value={form.values.status || ''}
                  onChange={(value) => form.setValue('status', value as string)}
                  options={[
                    { value: '', label: 'All Statuses' },
                    { value: 'ACTIVE', label: 'Active' },
                    { value: 'REDEEMED', label: 'Redeemed' },
                    { value: 'EXPIRED', label: 'Expired' },
                    { value: 'DEACTIVATED', label: 'Deactivated' },
                  ]}
                />
              </FormField>

              <FormField
                label="Filter by Batch ID"
                error={form.errors.batchId}
              >
                <Input
                  type="text"
                  label=""
                  value={form.values.batchId || ''}
                  onChange={(value) => form.setValue('batchId', value)}
                  placeholder="Enter batch ID"
                />
              </FormField>

              <FormField
                label="Date Range"
                error={form.errors.dateFrom || form.errors.dateTo}
              >
                <div className="space-y-2">
                  <Input
                    type="date"
                    label=""
                    value={form.values.dateFrom || ''}
                    onChange={(value) => form.setValue('dateFrom', value)}
                    placeholder="From date"
                  />
                  <Input
                    type="date"
                    label=""
                    value={form.values.dateTo || ''}
                    onChange={(value) => form.setValue('dateTo', value)}
                    placeholder="To date"
                    min={form.values.dateFrom || undefined}
                  />
                </div>
              </FormField>
            </div>

            <div className="space-y-3">
              <Checkbox
                label="Include batch information"
                checked={form.values.includeBatchInfo || false}
                onChange={(checked) => form.setValue('includeBatchInfo', checked)}
                helpText="Include batch ID and batch name in the export"
              />
              
              <Checkbox
                label="Include metadata"
                checked={form.values.includeMetadata || false}
                onChange={(checked) => form.setValue('includeMetadata', checked)}
                helpText="Include creation timestamps and user information"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button
                type="button"
                variant="secondary"
                onClick={onClose}
                disabled={isExporting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={isExporting}
                disabled={isExporting}
              >
                Export Coupons
              </Button>
            </div>
          </form>
        </Card>

        {/* Export Tips */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Export Tips</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• CSV format is recommended for data analysis and spreadsheet applications</li>
            <li>• PDF format is better for printing and sharing formatted reports</li>
            <li>• Use date filters to export coupons from specific time periods</li>
            <li>• Large exports may take a few moments to process</li>
          </ul>
        </Card>
      </div>
    </Modal>
  );
}
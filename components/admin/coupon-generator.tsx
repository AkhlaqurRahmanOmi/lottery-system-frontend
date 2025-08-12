'use client';

import React, { useState } from 'react';
import { useForm } from '@/hooks/use-form';
import { couponGenerationSchema, CouponGenerationFormData } from '@/lib/validations';
import { useMutation } from '@/hooks/use-api';
import { couponsApi } from '@/lib/api/coupons';
import { Coupon } from '@/types';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import FormField from '@/components/forms/form-field';
import Card from '@/components/ui/card';
import Modal from '@/components/ui/modal';
import { toast } from '@/components/ui/toast';

interface CouponGeneratorProps {
  onSuccess?: (coupons: Coupon[]) => void;
}

export default function CouponGenerator({ onSuccess }: CouponGeneratorProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [generatedCoupons, setGeneratedCoupons] = useState<Coupon[]>([]);

  const generateMutation = useMutation(couponsApi.generate, {
    onSuccess: (coupons) => {
      setGeneratedCoupons(coupons);
      setShowPreview(true);
      toast.success(`Successfully generated ${coupons.length} coupon(s)`);
      if (onSuccess) {
        onSuccess(coupons);
      }
    },
    onError: (error) => {
      toast.error(`Failed to generate coupons: ${error}`);
    },
  });

  const form = useForm<CouponGenerationFormData>({
    initialValues: {
      count: 1,
      batchName: '',
      codeLength: 10,
      expiresAt: '',
      prefix: '',
    },
    validationSchema: couponGenerationSchema,
    onSubmit: async (values) => {
      // Convert form values to API format
      const apiData = {
        count: values.count,
        batchName: values.batchName || undefined,
        codeLength: values.codeLength || undefined,
        expiresAt: values.expiresAt || undefined,
        prefix: values.prefix || undefined,
      };
      
      await generateMutation.mutate(apiData);
    },
  });

  const handleExportCoupons = (format: 'csv' | 'pdf') => {
    // Create downloadable content
    if (format === 'csv') {
      const csvContent = [
        'Coupon Code,Batch ID,Status,Created At,Expires At',
        ...generatedCoupons.map(coupon => 
          `${coupon.couponCode},${coupon.batchId || ''},${coupon.status},${coupon.createdAt},${coupon.expiresAt || ''}`
        )
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `coupons-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } else {
      // For PDF, we would typically use a library like jsPDF
      toast.info('PDF export functionality will be implemented with a PDF library');
    }
  };

  const handlePrintCoupons = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Generated Coupons</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              .coupon { 
                border: 2px dashed #ccc; 
                padding: 20px; 
                margin: 10px 0; 
                text-align: center;
                page-break-inside: avoid;
              }
              .coupon-code { 
                font-size: 24px; 
                font-weight: bold; 
                letter-spacing: 2px;
                margin: 10px 0;
              }
              .coupon-info { font-size: 12px; color: #666; }
              @media print {
                .coupon { page-break-inside: avoid; }
              }
            </style>
          </head>
          <body>
            <h1>Generated Coupons</h1>
            ${generatedCoupons.map(coupon => `
              <div class="coupon">
                <div class="coupon-code">${coupon.couponCode}</div>
                <div class="coupon-info">
                  ${coupon.batchId ? `Batch: ${coupon.batchId}<br>` : ''}
                  Created: ${new Date(coupon.createdAt).toLocaleDateString()}<br>
                  ${coupon.expiresAt ? `Expires: ${new Date(coupon.expiresAt).toLocaleDateString()}` : 'No expiration'}
                </div>
              </div>
            `).join('')}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <>
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Generate Coupons</h3>
        
        <form onSubmit={form.handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Number of Coupons"
              required
              error={form.errors.count}
            >
              <Input
                type="number"
                label=""
                value={form.values.count.toString()}
                onChange={(value) => form.setValue('count', parseInt(value) || 1)}
                placeholder="Enter number of coupons"
                min="1"
                max="1000"
                required
              />
            </FormField>

            <FormField
              label="Code Length"
              error={form.errors.codeLength}
              helpText="Length of each coupon code (8-12 characters)"
            >
              <Input
                type="number"
                label=""
                value={form.values.codeLength?.toString() || '10'}
                onChange={(value) => form.setValue('codeLength', parseInt(value) || 10)}
                placeholder="10"
                min="8"
                max="12"
              />
            </FormField>

            <FormField
              label="Batch Name"
              error={form.errors.batchName}
              helpText="Optional name to group these coupons"
            >
              <Input
                type="text"
                label=""
                value={form.values.batchName || ''}
                onChange={(value) => form.setValue('batchName', value)}
                placeholder="e.g., Summer Campaign 2024"
                maxLength={100}
              />
            </FormField>

            <FormField
              label="Code Prefix"
              error={form.errors.prefix}
              helpText="Optional prefix for coupon codes (max 4 characters)"
            >
              <Input
                type="text"
                label=""
                value={form.values.prefix || ''}
                onChange={(value) => form.setValue('prefix', value.toUpperCase())}
                placeholder="e.g., SALE"
                maxLength={4}
                style={{ textTransform: 'uppercase' }}
              />
            </FormField>

            <FormField
              label="Expiration Date"
              error={form.errors.expiresAt}
              helpText="Optional expiration date and time"
              className="md:col-span-2"
            >
              <Input
                type="datetime-local"
                label=""
                value={form.values.expiresAt || ''}
                onChange={(value) => form.setValue('expiresAt', value)}
                min={new Date().toISOString().slice(0, 16)}
              />
            </FormField>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => form.reset()}
              disabled={form.isSubmitting}
            >
              Reset
            </Button>
            <Button
              type="submit"
              loading={form.isSubmitting}
              disabled={form.isSubmitting}
            >
              Generate Coupons
            </Button>
          </div>
        </form>
      </Card>

      {/* Preview Modal */}
      <Modal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        title="Generated Coupons"
        size="lg"
      >
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Successfully generated {generatedCoupons.length} coupon(s)
            </p>
            <div className="flex space-x-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleExportCoupons('csv')}
              >
                Export CSV
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleExportCoupons('pdf')}
              >
                Export PDF
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handlePrintCoupons}
              >
                Print
              </Button>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto border border-gray-200 rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                    Coupon Code
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                    Batch ID
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                    Expires At
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {generatedCoupons.map((coupon) => (
                  <tr key={coupon.id}>
                    <td className="px-4 py-2 text-sm font-mono text-gray-900">
                      {coupon.couponCode}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-900">
                      {coupon.batchId || '-'}
                    </td>
                    <td className="px-4 py-2 text-sm">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        coupon.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                        coupon.status === 'REDEEMED' ? 'bg-blue-100 text-blue-800' :
                        coupon.status === 'EXPIRED' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {coupon.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-900">
                      {coupon.expiresAt 
                        ? new Date(coupon.expiresAt).toLocaleDateString()
                        : 'No expiration'
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <Button onClick={() => setShowPreview(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
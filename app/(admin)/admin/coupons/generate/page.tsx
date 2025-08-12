'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Breadcrumb from '@/components/layout/breadcrumb';
import CouponGenerator from '@/components/admin/coupon-generator';
import { Coupon } from '@/types';

export default function GenerateCouponsPage() {
  const router = useRouter();
  
  const breadcrumbItems = [
    { name: 'Coupons', href: '/admin/coupons' },
    { name: 'Generate', current: true },
  ];

  const handleSuccess = (coupons: Coupon[]) => {
    // Optionally redirect to the main coupons page after generation
    // router.push('/admin/coupons');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="md:flex md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Generate Coupons
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Create new coupon codes for your lottery campaigns.
          </p>
        </div>
      </div>

      <CouponGenerator onSuccess={handleSuccess} />
    </div>
  );
}
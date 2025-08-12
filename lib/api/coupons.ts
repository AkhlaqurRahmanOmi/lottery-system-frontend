import { apiClient } from '@/lib/api-client';
import { 
  Coupon, 
  CouponGenerationDto, 
  CouponListParams, 
  CouponValidationResponse,
  CouponStatistics,
  BatchStatistics,
  ApiResponse 
} from '@/types';

export interface CouponExportDto {
  format: 'csv' | 'pdf';
  status?: string;
  batchId?: string;
  createdFrom?: string;
  createdTo?: string;
  includeBatchInfo?: boolean;
}



export const couponsApi = {
  // Generate coupons
  generate: (data: CouponGenerationDto): Promise<ApiResponse<Coupon[]>> => {
    return apiClient.post('/coupons/generate', data);
  },

  // List coupons with pagination and filtering
  list: (params?: CouponListParams): Promise<ApiResponse<Coupon[]>> => {
    return apiClient.get('/coupons', { params });
  },

  // Get coupon by ID
  getById: (id: number): Promise<ApiResponse<Coupon>> => {
    return apiClient.get(`/coupons/${id}`);
  },

  // Get coupon by code
  getByCode: (code: string): Promise<ApiResponse<Coupon>> => {
    return apiClient.get(`/coupons/code/${code}`);
  },

  // Validate coupon code
  validate: (couponCode: string): Promise<ApiResponse<CouponValidationResponse>> => {
    return apiClient.post('/coupons/validate', { couponCode });
  },

  // Deactivate coupon
  deactivate: (id: number): Promise<ApiResponse<void>> => {
    return apiClient.put(`/coupons/${id}/deactivate`);
  },

  // Export coupons
  export: (data: CouponExportDto): Promise<ApiResponse<string>> => {
    return apiClient.post('/coupons/export', data);
  },

  // Get coupon statistics
  getStatistics: (): Promise<ApiResponse<CouponStatistics>> => {
    return apiClient.get('/coupons/statistics');
  },

  // Get batch statistics
  getBatches: (): Promise<ApiResponse<BatchStatistics[]>> => {
    return apiClient.get('/coupons/batches');
  },

  // Get specific batch
  getBatch: (batchId: string): Promise<ApiResponse<BatchStatistics>> => {
    return apiClient.get(`/coupons/batches/${batchId}`);
  },

  // Deactivate entire batch
  deactivateBatch: (batchId: string): Promise<ApiResponse<void>> => {
    return apiClient.put(`/coupons/batches/${batchId}/deactivate`);
  },
};
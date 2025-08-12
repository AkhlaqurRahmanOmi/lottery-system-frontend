// Core API Response Types
export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message?: string;
  data: T;
  meta?: {
    timestamp: string;
    traceId: string;
    version: string;
  };
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ApiError {
  success: false;
  statusCode: number;
  error: {
    code: string;
    message: string;
    details?: any[];
    hint?: string;
  };
  meta: {
    timestamp: string;
    traceId: string;
    version: string;
  };
}

// Authentication Types
export interface AuthState {
  isAuthenticated: boolean;
  admin: AdminProfile | null;
  token: string | null;
  loading: boolean;
}

export interface AdminProfile {
  id: number;
  username: string;
  email: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
  lastLogin: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  admin: AdminProfile;
  expiresIn: number;
}

// Coupon Types
export interface Coupon {
  id: number;
  couponCode: string;
  batchId?: string;
  codeLength: number;
  status: 'ACTIVE' | 'REDEEMED' | 'EXPIRED' | 'DEACTIVATED';
  createdBy: number;
  createdAt: string;
  expiresAt?: string;
  redeemedAt?: string;
  redeemedBy?: number;
}

export interface CouponGenerationDto {
  count: number;
  batchName?: string;
  expiresAt?: string;
  codeLength?: number;
  prefix?: string;
}

export interface CouponListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  batchId?: string;
  createdBy?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface CouponValidationResponse {
  isValid: boolean;
  message: string;
  coupon?: {
    id: number;
    couponCode: string;
    expiresAt?: string;
  };
}

// User Submission Types
export interface UserSubmissionDto {
  couponCode: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  productExperience: string;
  selectedRewardId?: number;
}

export interface UserSubmission {
  id: number;
  couponId: number;
  couponCode: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  productExperience: string;
  submittedAt: string;
  assignedRewardId?: number;
  rewardAssignedAt?: string;
  rewardAssignedBy?: number;
}

export interface SubmissionListParams {
  page?: number;
  limit?: number;
  search?: string;
  hasReward?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Reward Types
export interface RewardAccount {
  id: number;
  serviceName: string;
  accountType: string;
  category: 'STREAMING_SERVICE' | 'GIFT_CARD' | 'SUBSCRIPTION' | 'DIGITAL_PRODUCT' | 'OTHER';
  status: 'AVAILABLE' | 'ASSIGNED' | 'EXPIRED' | 'DEACTIVATED';
  assignedToUserId?: number;
  assignedAt?: string;
  description?: string;
  value?: number;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: number;
}

export interface CreateRewardAccountDto {
  serviceName: string;
  accountType: string;
  category: 'STREAMING_SERVICE' | 'GIFT_CARD' | 'SUBSCRIPTION' | 'DIGITAL_PRODUCT' | 'OTHER';
  credentials: {
    username?: string;
    password?: string;
    email?: string;
    [key: string]: any;
  };
  description?: string;
  value?: number;
  expiresAt?: string;
}

export interface RewardListParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: string;
  assignedToUserId?: number;
  createdBy?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Dashboard Statistics Types
export interface DashboardStats {
  totalCoupons: number;
  activeCoupons: number;
  redeemedCoupons: number;
  totalSubmissions: number;
  pendingRewards: number;
  assignedRewards: number;
}

// Form State Types
export interface FormState<T> {
  values: T;
  errors: Record<keyof T, string>;
  touched: Record<keyof T, boolean>;
  isValid: boolean;
  isSubmitting: boolean;
}

// API State Management Types
export interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// UI Component Types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface InputProps {
  type: string;
  label: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
  min?: string;
  max?: string;
  maxLength?: number;
  minLength?: number;
  step?: string;
  style?: React.CSSProperties;
}

// Table/Data Display Types
export interface DataTableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, row: T, index: number) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

export interface SortingState {
  column: string;
  direction: 'asc' | 'desc';
}

export interface FilteringState {
  [key: string]: any;
}

// Additional UI Component Types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeOnOverlayClick?: boolean;
  showCloseButton?: boolean;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
  hover?: boolean;
}

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'white';
  className?: string;
  text?: string;
}

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  label?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  value: string | number;
  onChange: (value: string | number) => void;
  options: SelectOption[];
  className?: string;
  disabled?: boolean;
  helpText?: string;
}

export interface TextareaProps {
  label?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
  rows?: number;
  maxLength?: number;
  helpText?: string;
}

export interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  error?: string;
  helpText?: string;
  className?: string;
}

export interface FormFieldProps {
  children: React.ReactNode;
  label?: string;
  error?: string;
  required?: boolean;
  helpText?: string;
  className?: string;
}
// Aditional Coupon Types
export interface CouponExportDto {
  format: 'csv' | 'pdf';
  status?: string;
  batchId?: string;
  createdFrom?: string;
  createdTo?: string;
  includeBatchInfo?: boolean;
}

export interface CouponStatistics {
  total: number;
  active: number;
  redeemed: number;
  expired: number;
  deactivated: number;
  redemptionRate: number;
  batchStats: {
    totalBatches: number;
    activeBatches: number;
    averageCouponsPerBatch: number;
  };
  recentActivity: {
    generatedToday: number;
    redeemedToday: number;
    generatedThisWeek: number;
    redeemedThisWeek: number;
  };
}

export interface BatchStatistics {
  batchId: string;
  batchName?: string;
  totalCoupons: number;
  activeCoupons: number;
  redeemedCoupons: number;
  expiredCoupons: number;
  deactivatedCoupons: number;
  createdAt: string;
  createdBy: number;
  redemptionRate: number;
}
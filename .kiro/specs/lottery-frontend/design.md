# Frontend Design Document

## Overview

The Lottery Coupon Management System Frontend is a modern, responsive web application built with Next.js 15, React 19, TypeScript, and Tailwind CSS. The application provides two distinct user experiences: a comprehensive admin dashboard for system management and a streamlined public interface for coupon redemption. The design emphasizes usability, accessibility, and performance while maintaining a clean, professional aesthetic.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Browser"
        A[React Components]
        B[State Management]
        C[API Client]
    end
    
    subgraph "Next.js Application"
        D[App Router]
        E[Server Components]
        F[Client Components]
        G[API Routes]
        H[Middleware]
    end
    
    subgraph "External Services"
        I[Backend REST API]
        J[Authentication Service]
    end
    
    A --> D
    B --> F
    C --> G
    G --> I
    H --> J
    E --> I
    F --> C
```

### Application Structure

```
app/
├── (admin)/                    # Admin route group
│   ├── admin/
│   │   ├── layout.tsx         # Admin layout with navigation
│   │   ├── page.tsx           # Admin dashboard
│   │   ├── coupons/
│   │   │   ├── page.tsx       # Coupon management
│   │   │   ├── generate/
│   │   │   │   └── page.tsx   # Coupon generation
│   │   │   └── [id]/
│   │   │       └── page.tsx   # Coupon details
│   │   ├── submissions/
│   │   │   ├── page.tsx       # User submissions
│   │   │   └── [id]/
│   │   │       └── page.tsx   # Submission details
│   │   ├── rewards/
│   │   │   ├── page.tsx       # Reward management
│   │   │   ├── create/
│   │   │   │   └── page.tsx   # Create reward account
│   │   │   └── [id]/
│   │   │       └── page.tsx   # Reward details
│   │   └── analytics/
│   │       └── page.tsx       # Analytics dashboard
│   └── login/
│       └── page.tsx           # Admin login
├── (public)/                  # Public route group
│   ├── page.tsx              # Coupon redemption page
│   ├── success/
│   │   └── page.tsx          # Success confirmation
│   └── error/
│       └── page.tsx          # Error page
├── api/                      # API routes for client-server communication
│   ├── auth/
│   │   ├── login/
│   │   │   └── route.ts      # Login endpoint
│   │   └── logout/
│   │       └── route.ts      # Logout endpoint
│   └── proxy/                # API proxy routes
│       ├── coupons/
│       ├── submissions/
│       └── rewards/
├── components/               # Reusable components
│   ├── ui/                  # Base UI components
│   ├── forms/               # Form components
│   ├── layout/              # Layout components
│   └── admin/               # Admin-specific components
├── lib/                     # Utility libraries
│   ├── api.ts              # API client
│   ├── auth.ts             # Authentication utilities
│   ├── utils.ts            # General utilities
│   └── validations.ts      # Form validation schemas
├── hooks/                   # Custom React hooks
├── types/                   # TypeScript type definitions
├── styles/                  # Global styles
└── middleware.ts            # Next.js middleware for auth
```

## Components and Interfaces

### 1. Authentication System

**Purpose**: Handle admin authentication and session management

**Components**:
- `LoginForm`: Admin login interface
- `AuthProvider`: Context provider for authentication state
- `ProtectedRoute`: Route protection wrapper
- `useAuth`: Authentication hook

**Key Interfaces**:
```typescript
interface AuthState {
  isAuthenticated: boolean;
  admin: AdminProfile | null;
  token: string | null;
  loading: boolean;
}

interface AdminProfile {
  id: number;
  username: string;
  email: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
  lastLogin: string;
}

interface LoginCredentials {
  username: string;
  password: string;
}
```

### 2. Admin Dashboard Components

**Purpose**: Provide comprehensive admin interface for system management

**Components**:
- `AdminLayout`: Main admin layout with navigation
- `DashboardStats`: Key metrics and statistics
- `AdminNavigation`: Sidebar navigation
- `DataTable`: Reusable table component with sorting/filtering
- `ExportButton`: Data export functionality

**Key Interfaces**:
```typescript
interface DashboardStats {
  totalCoupons: number;
  activeCoupons: number;
  redeemedCoupons: number;
  totalSubmissions: number;
  pendingRewards: number;
  assignedRewards: number;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  loading?: boolean;
  pagination?: PaginationState;
  sorting?: SortingState;
  filtering?: FilteringState;
  onExport?: () => void;
}
```

### 3. Coupon Management Components

**Purpose**: Handle coupon generation, viewing, and management

**Components**:
- `CouponGenerator`: Form for generating coupons
- `CouponList`: Display and manage existing coupons
- `CouponCard`: Individual coupon display
- `BatchManager`: Batch operations interface
- `CouponExporter`: Export functionality

**Key Interfaces**:
```typescript
interface CouponGenerationDto {
  count: number;
  batchName?: string;
  expiresAt?: string;
  codeLength?: number;
  prefix?: string;
}

interface Coupon {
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

interface CouponListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  batchId?: string;
  createdBy?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface CouponExportDto {
  format: 'csv' | 'pdf';
  status?: string;
  batchId?: string;
  createdFrom?: string;
  createdTo?: string;
  includeBatchInfo?: boolean;
}
```

### 4. User Submission Components

**Purpose**: Handle user data collection and admin review

**Components**:
- `SubmissionList`: Display all user submissions
- `SubmissionDetails`: Detailed view of individual submission
- `RewardAssignment`: Interface for assigning rewards
- `SubmissionFilters`: Filtering and search interface

**Key Interfaces**:
```typescript
interface UserSubmissionDto {
  couponCode: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  productExperience: string;
  selectedRewardId?: number;
}

interface UserSubmission {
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

interface SubmissionListParams {
  page?: number;
  limit?: number;
  search?: string;
  hasReward?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface AssignRewardDto {
  submissionId: number;
  rewardAccountId: number;
  notes?: string;
}

interface BulkAssignRewardDto {
  submissionIds: number[];
  rewardAccountIds: number[];
  notes?: string;
}
```

### 5. Reward Management Components

**Purpose**: Manage reward accounts and distribution

**Components**:
- `RewardAccountList`: Display all reward accounts
- `RewardAccountForm`: Create/edit reward accounts
- `RewardDistribution`: Track reward assignments
- `RewardInventory`: Inventory management interface

**Key Interfaces**:
```typescript
interface CreateRewardAccountDto {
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

interface RewardAccount {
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

interface RewardAccountWithCredentials extends RewardAccount {
  credentials: {
    username?: string;
    password?: string;
    email?: string;
    [key: string]: any;
  };
}

interface RewardListParams {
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

interface AssignRewardAccountDto {
  rewardAccountId: number;
  submissionId: number;
  notes?: string;
}
```

### 6. Public User Interface Components

**Purpose**: Provide simple coupon redemption interface

**Components**:
- `CouponRedemptionForm`: Main redemption interface
- `UserInfoForm`: User information collection
- `SuccessMessage`: Confirmation display
- `ErrorMessage`: Error handling display

**Key Interfaces**:
```typescript
interface CouponValidationResponse {
  isValid: boolean;
  message: string;
  coupon?: {
    id: number;
    couponCode: string;
    expiresAt?: string;
  };
}

interface UserSubmissionForm {
  couponCode: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  productExperience: string;
}
```

### 7. Shared UI Components

**Purpose**: Provide consistent, reusable interface elements

**Components**:
- `Button`: Styled button component with variants
- `Input`: Form input with validation states
- `Modal`: Modal dialog component
- `Toast`: Notification system
- `LoadingSpinner`: Loading indicators
- `Card`: Content container component

**Key Interfaces**:
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'danger' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

interface InputProps {
  type: string;
  label: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}
```

## Data Models

### Frontend State Management

The application uses React's built-in state management with custom hooks for complex state:

```typescript
// Authentication State
interface AuthContextType {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

// API State Management
interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// Form State
interface FormState<T> {
  values: T;
  errors: Record<keyof T, string>;
  touched: Record<keyof T, boolean>;
  isValid: boolean;
  isSubmitting: boolean;
}

// Additional API Interfaces
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  admin: AdminProfile;
  expiresIn: number;
}

interface AdminListParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: 'ADMIN' | 'SUPER_ADMIN';
  isActive?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface CreateAdminDto {
  username: string;
  email: string;
  password: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
}

interface CouponStatistics {
  total: number;
  active: number;
  redeemed: number;
  expired: number;
  deactivated: number;
  redemptionRate: number;
}

interface SubmissionStatistics {
  total: number;
  withRewards: number;
  withoutRewards: number;
  recentSubmissions: number;
}

interface AnalyticsSummary {
  totalCoupons: number;
  activeCoupons: number;
  redeemedCoupons: number;
  totalSubmissions: number;
  pendingRewards: number;
  assignedRewards: number;
  conversionRate: number;
  recentActivity: {
    newSubmissions: number;
    newRedemptions: number;
    rewardsAssigned: number;
  };
}

interface ExportSubmissionsDto {
  format: 'CSV' | 'EXCEL' | 'PDF';
  filters?: {
    dateFrom?: string;
    dateTo?: string;
    hasReward?: boolean;
    couponBatchId?: string;
    rewardCategory?: string;
  };
  includeMetadata?: boolean;
}

interface ExportCouponsDto {
  format: 'CSV' | 'EXCEL' | 'PDF';
  filters?: {
    status?: string;
    batchId?: string;
    createdFrom?: string;
    createdTo?: string;
  };
  includeBatchInfo?: boolean;
}
```

### API Client Structure

```typescript
interface ApiResponse<T> {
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

interface ApiError {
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

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  setToken(token: string) {
    this.token = token;
  }

  async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const config: RequestInit = {
      method: options.method || 'GET',
      headers,
      ...options,
    };

    if (options.body) {
      config.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw data as ApiError;
    }

    return data as ApiResponse<T>;
  }

  // Authentication endpoints
  auth = {
    login: (credentials: LoginCredentials) => 
      this.request<AuthResponse>('/auth/login', { method: 'POST', body: credentials }),
    logout: () => 
      this.request('/auth/logout', { method: 'POST' }),
    refresh: (refreshToken: string) => 
      this.request<AuthResponse>('/auth/refresh', { method: 'POST', body: { refreshToken } }),
    getProfile: () => 
      this.request<AdminProfile>('/auth/profile'),
  };

  // Admin management endpoints
  admin = {
    list: (params?: AdminListParams) => 
      this.request<AdminProfile[]>('/admin', { params }),
    create: (data: CreateAdminDto) => 
      this.request<AdminProfile>('/admin', { method: 'POST', body: data }),
    getById: (id: number) => 
      this.request<AdminProfile>(`/admin/${id}`),
    update: (id: number, data: Partial<CreateAdminDto>) => 
      this.request<AdminProfile>(`/admin/${id}`, { method: 'PUT', body: data }),
    deactivate: (id: number) => 
      this.request(`/admin/${id}/deactivate`, { method: 'PUT' }),
    reactivate: (id: number) => 
      this.request(`/admin/${id}/reactivate`, { method: 'PUT' }),
    getStatistics: () => 
      this.request<AdminStatistics>('/admin/statistics'),
  };

  // Coupon management endpoints
  coupons = {
    generate: (data: CouponGenerationDto) => 
      this.request<Coupon[]>('/coupons/generate', { method: 'POST', body: data }),
    list: (params?: CouponListParams) => 
      this.request<Coupon[]>('/coupons', { params }),
    getById: (id: number) => 
      this.request<Coupon>(`/coupons/${id}`),
    getByCode: (code: string) => 
      this.request<Coupon>(`/coupons/code/${code}`),
    validate: (couponCode: string) => 
      this.request<CouponValidationResponse>('/coupons/validate', { method: 'POST', body: { couponCode } }),
    deactivate: (id: number) => 
      this.request(`/coupons/${id}/deactivate`, { method: 'PUT' }),
    export: (data: CouponExportDto) => 
      this.request<string>('/coupons/export', { method: 'POST', body: data }),
    getStatistics: () => 
      this.request<CouponStatistics>('/coupons/statistics'),
    getBatches: () => 
      this.request<BatchStatistics[]>('/coupons/batches'),
    getBatch: (batchId: string) => 
      this.request<BatchStatistics>(`/coupons/batches/${batchId}`),
    deactivateBatch: (batchId: string) => 
      this.request(`/coupons/batches/${batchId}/deactivate`, { method: 'PUT' }),
  };

  // Submission management endpoints
  submissions = {
    validateCoupon: (couponCode: string) => 
      this.request<CouponValidationResponse>('/submissions/validate-coupon', { method: 'POST', body: { couponCode } }),
    create: (data: UserSubmissionDto) => 
      this.request<UserSubmission>('/submissions', { method: 'POST', body: data }),
    list: (params?: SubmissionListParams) => 
      this.request<UserSubmission[]>('/submissions', { params }),
    getById: (id: number) => 
      this.request<UserSubmission>(`/submissions/${id}`),
    assignReward: (data: AssignRewardDto) => 
      this.request('/submissions/assign-reward', { method: 'POST', body: data }),
    bulkAssignRewards: (data: BulkAssignRewardDto) => 
      this.request('/submissions/bulk-assign-rewards', { method: 'POST', body: data }),
    removeReward: (id: number) => 
      this.request(`/submissions/${id}/reward`, { method: 'DELETE' }),
    getWithoutRewards: () => 
      this.request<UserSubmission[]>('/submissions/without-rewards'),
    getStatistics: () => 
      this.request<SubmissionStatistics>('/submissions/statistics'),
    searchByEmail: (email: string, limit?: number) => 
      this.request<UserSubmission[]>('/submissions/search/email', { params: { email, limit } }),
  };

  // Reward account management endpoints
  rewards = {
    list: (params?: RewardListParams) => 
      this.request<RewardAccount[]>('/admin/reward-accounts', { params }),
    create: (data: CreateRewardAccountDto) => 
      this.request<RewardAccount>('/admin/reward-accounts', { method: 'POST', body: data }),
    getById: (id: number) => 
      this.request<RewardAccount>(`/admin/reward-accounts/${id}`),
    getWithCredentials: (id: number) => 
      this.request<RewardAccountWithCredentials>(`/admin/reward-accounts/${id}/credentials`),
    update: (id: number, data: Partial<CreateRewardAccountDto>) => 
      this.request<RewardAccount>(`/admin/reward-accounts/${id}`, { method: 'PUT', body: data }),
    delete: (id: number) => 
      this.request(`/admin/reward-accounts/${id}`, { method: 'DELETE' }),
    getAvailable: (category?: string) => 
      this.request<RewardAccount[]>('/admin/reward-accounts/available', { params: { category } }),
    assign: (data: AssignRewardAccountDto) => 
      this.request('/admin/reward-accounts/assign', { method: 'POST', body: data }),
    unassign: (id: number) => 
      this.request(`/admin/reward-accounts/${id}/unassign`, { method: 'PUT' }),
    getInventoryStats: () => 
      this.request<RewardInventoryStats>('/admin/reward-accounts/inventory/stats'),
    getDistributionAnalytics: () => 
      this.request<RewardDistributionAnalytics>('/admin/reward-accounts/distribution/analytics'),
  };

  // Analytics and data management endpoints
  analytics = {
    getSummary: () => 
      this.request<AnalyticsSummary>('/data-management/analytics/summary'),
    getConversionRates: () => 
      this.request<ConversionRates>('/data-management/analytics/conversion-rates'),
    getPerformance: (days?: number) => 
      this.request<PerformanceMetrics>('/data-management/analytics/performance', { params: { days } }),
    getCampaigns: (params?: CampaignAnalyticsParams) => 
      this.request<CampaignAnalytics[]>('/data-management/analytics/campaigns', { params }),
    getRewardDistribution: (params?: RewardDistributionParams) => 
      this.request<RewardDistributionData>('/data-management/analytics/reward-distribution', { params }),
    getRewardInventory: () => 
      this.request<RewardInventoryAnalytics>('/data-management/analytics/reward-inventory'),
    getRewardTrends: (period?: string) => 
      this.request<RewardTrends>('/data-management/analytics/reward-trends', { params: { period } }),
  };

  // Export endpoints
  export = {
    submissions: (data: ExportSubmissionsDto) => 
      this.request<string>('/data-management/export/submissions', { method: 'POST', body: data }),
    coupons: (data: ExportCouponsDto) => 
      this.request<string>('/data-management/export/coupons', { method: 'POST', body: data }),
    getTemplates: () => 
      this.request<ExportTemplate[]>('/data-management/export/templates'),
  };
}
```

## Error Handling

### Error Boundary Implementation

```typescript
interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  constructor(props: PropsWithChildren) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }

    return this.props.children;
  }
}
```

### API Error Handling

```typescript
interface ApiError {
  code: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path?: string;
}

class ApiErrorHandler {
  static handle(error: ApiError): string {
    switch (error.code) {
      case 'COUPON_VALIDATION_ERROR':
        return 'Invalid coupon code. Please check and try again.';
      case 'COUPON_EXPIRED':
        return 'This coupon has expired and cannot be redeemed.';
      case 'COUPON_ALREADY_REDEEMED':
        return 'This coupon has already been used.';
      case 'UNAUTHORIZED':
        return 'Please log in to continue.';
      case 'FORBIDDEN':
        return 'You do not have permission to perform this action.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  }
}
```

### Form Validation

```typescript
import { z } from 'zod';

const couponGenerationSchema = z.object({
  quantity: z.number().min(1).max(1000),
  codeLength: z.number().min(8).max(12),
  expirationDays: z.number().min(1).max(365),
  batchName: z.string().optional(),
});

const userSubmissionSchema = z.object({
  couponCode: z.string().min(1, 'Coupon code is required'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number'),
  address: z.string().min(10, 'Please provide a complete address'),
  productExperience: z.string().min(10, 'Please share your experience (minimum 10 characters)'),
});

const rewardAccountSchema = z.object({
  serviceName: z.string().min(1, 'Service name is required'),
  accountType: z.string().min(1, 'Account type is required'),
  credentials: z.string().min(1, 'Credentials are required'),
  subscriptionDuration: z.string().optional(),
  description: z.string().optional(),
  category: z.enum(['STREAMING_SERVICE', 'GIFT_CARD', 'SUBSCRIPTION', 'DIGITAL_PRODUCT', 'OTHER']),
});
```

## Testing Strategy

### Component Testing

```typescript
// Example: CouponRedemptionForm test
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CouponRedemptionForm } from '@/components/forms/CouponRedemptionForm';

describe('CouponRedemptionForm', () => {
  const mockOnSubmit = jest.fn();
  const mockOnValidate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should validate coupon code before showing form', async () => {
    mockOnValidate.mockResolvedValue({ isValid: true, message: 'Valid coupon' });
    
    render(<CouponRedemptionForm onSubmit={mockOnSubmit} onValidate={mockOnValidate} />);
    
    const input = screen.getByLabelText(/coupon code/i);
    fireEvent.change(input, { target: { value: 'TEST123456' } });
    fireEvent.click(screen.getByText(/validate/i));
    
    await waitFor(() => {
      expect(mockOnValidate).toHaveBeenCalledWith('TEST123456');
    });
  });

  it('should show user form after valid coupon', async () => {
    mockOnValidate.mockResolvedValue({ isValid: true, message: 'Valid coupon' });
    
    render(<CouponRedemptionForm onSubmit={mockOnSubmit} onValidate={mockOnValidate} />);
    
    // Validate coupon first
    const input = screen.getByLabelText(/coupon code/i);
    fireEvent.change(input, { target: { value: 'TEST123456' } });
    fireEvent.click(screen.getByText(/validate/i));
    
    await waitFor(() => {
      expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    });
  });
});
```

### Integration Testing

```typescript
// Example: Admin dashboard integration test
import { render, screen, waitFor } from '@testing-library/react';
import { AdminDashboard } from '@/app/admin/page';
import { AuthProvider } from '@/components/providers/AuthProvider';

const mockApiClient = {
  admin: {
    getDashboardStats: jest.fn(),
  },
};

describe('AdminDashboard Integration', () => {
  it('should load and display dashboard statistics', async () => {
    const mockStats = {
      totalCoupons: 100,
      activeCoupons: 75,
      redeemedCoupons: 25,
      totalSubmissions: 25,
      pendingRewards: 10,
      assignedRewards: 15,
    };

    mockApiClient.admin.getDashboardStats.mockResolvedValue({ data: mockStats });

    render(
      <AuthProvider>
        <AdminDashboard />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('100')).toBeInTheDocument(); // Total coupons
      expect(screen.getByText('75')).toBeInTheDocument(); // Active coupons
      expect(screen.getByText('25')).toBeInTheDocument(); // Redeemed coupons
    });
  });
});
```

### E2E Testing with Playwright

```typescript
// Example: End-to-end coupon redemption test
import { test, expect } from '@playwright/test';

test.describe('Coupon Redemption Flow', () => {
  test('should allow user to redeem valid coupon', async ({ page }) => {
    await page.goto('/');
    
    // Enter coupon code
    await page.fill('[data-testid="coupon-input"]', 'VALID123456');
    await page.click('[data-testid="validate-button"]');
    
    // Wait for form to appear
    await expect(page.locator('[data-testid="user-form"]')).toBeVisible();
    
    // Fill user information
    await page.fill('[data-testid="name-input"]', 'John Doe');
    await page.fill('[data-testid="email-input"]', 'john@example.com');
    await page.fill('[data-testid="phone-input"]', '+1234567890');
    await page.fill('[data-testid="address-input"]', '123 Main St, City, State');
    await page.fill('[data-testid="experience-input"]', 'Great product, very satisfied with the quality.');
    
    // Submit form
    await page.click('[data-testid="submit-button"]');
    
    // Verify success message
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    await expect(page.locator('[data-testid="success-message"]')).toContainText('Thank you for your submission');
  });

  test('should show error for invalid coupon', async ({ page }) => {
    await page.goto('/');
    
    await page.fill('[data-testid="coupon-input"]', 'INVALID123');
    await page.click('[data-testid="validate-button"]');
    
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible();
    await expect(page.locator('[data-testid="error-message"]')).toContainText('Invalid coupon code');
  });
});
```

## Environment Configuration

The application uses environment variables for configuration management, following the structure defined in `frontend.env.example`:

### Core Configuration

```typescript
// Environment configuration interface
interface AppConfig {
  // API Configuration
  apiBaseUrl: string;
  graphqlUrl?: string;
  wsUrl?: string;
  
  // Authentication
  tokenStorageKey: string;
  refreshTokenStorageKey: string;
  tokenRefreshBuffer: number;
  sessionTimeout: number;
  
  // Application
  appName: string;
  appVersion: string;
  environment: 'development' | 'staging' | 'production';
  debug: boolean;
  
  // UI Configuration
  theme: 'light' | 'dark' | 'auto';
  primaryColor: string;
  defaultPageSize: number;
  maxPageSize: number;
  dateFormat: string;
  datetimeFormat: string;
  
  // Feature Flags
  features: {
    realTimeUpdates: boolean;
    bulkOperations: boolean;
    advancedAnalytics: boolean;
    exportFunctionality: boolean;
    darkMode: boolean;
    notifications: boolean;
  };
  
  // Performance
  apiTimeout: number;
  apiRetryAttempts: number;
  apiRetryDelay: number;
  cacheEnabled: boolean;
  cacheTtl: number;
}

// Configuration loader
const loadConfig = (): AppConfig => ({
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
  graphqlUrl: process.env.NEXT_PUBLIC_GRAPHQL_URL,
  wsUrl: process.env.NEXT_PUBLIC_WS_URL,
  
  tokenStorageKey: process.env.NEXT_PUBLIC_TOKEN_STORAGE_KEY || 'lottery_admin_token',
  refreshTokenStorageKey: process.env.NEXT_PUBLIC_REFRESH_TOKEN_STORAGE_KEY || 'lottery_refresh_token',
  tokenRefreshBuffer: parseInt(process.env.NEXT_PUBLIC_TOKEN_REFRESH_BUFFER || '5'),
  sessionTimeout: parseInt(process.env.NEXT_PUBLIC_SESSION_TIMEOUT || '30'),
  
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Lottery Management System',
  appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
  environment: (process.env.NEXT_PUBLIC_ENV as any) || 'development',
  debug: process.env.NEXT_PUBLIC_DEBUG === 'true',
  
  theme: (process.env.NEXT_PUBLIC_THEME as any) || 'light',
  primaryColor: process.env.NEXT_PUBLIC_PRIMARY_COLOR || '#1976d2',
  defaultPageSize: parseInt(process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE || '10'),
  maxPageSize: parseInt(process.env.NEXT_PUBLIC_MAX_PAGE_SIZE || '100'),
  dateFormat: process.env.NEXT_PUBLIC_DATE_FORMAT || 'YYYY-MM-DD',
  datetimeFormat: process.env.NEXT_PUBLIC_DATETIME_FORMAT || 'YYYY-MM-DD HH:mm:ss',
  
  features: {
    realTimeUpdates: process.env.NEXT_PUBLIC_FEATURE_REAL_TIME_UPDATES === 'true',
    bulkOperations: process.env.NEXT_PUBLIC_FEATURE_BULK_OPERATIONS === 'true',
    advancedAnalytics: process.env.NEXT_PUBLIC_FEATURE_ADVANCED_ANALYTICS === 'true',
    exportFunctionality: process.env.NEXT_PUBLIC_FEATURE_EXPORT_FUNCTIONALITY === 'true',
    darkMode: process.env.NEXT_PUBLIC_FEATURE_DARK_MODE === 'true',
    notifications: process.env.NEXT_PUBLIC_FEATURE_NOTIFICATIONS === 'true',
  },
  
  apiTimeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000'),
  apiRetryAttempts: parseInt(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS || '3'),
  apiRetryDelay: parseInt(process.env.NEXT_PUBLIC_API_RETRY_DELAY || '1000'),
  cacheEnabled: process.env.NEXT_PUBLIC_CACHE_ENABLED === 'true',
  cacheTtl: parseInt(process.env.NEXT_PUBLIC_CACHE_TTL || '300000'),
});

export const config = loadConfig();
```

### API Endpoints Configuration

```typescript
// API endpoints configuration based on environment variables
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: process.env.NEXT_PUBLIC_AUTH_LOGIN_ENDPOINT || '/auth/login',
    REFRESH: process.env.NEXT_PUBLIC_AUTH_REFRESH_ENDPOINT || '/auth/refresh',
    LOGOUT: process.env.NEXT_PUBLIC_AUTH_LOGOUT_ENDPOINT || '/auth/logout',
    PROFILE: process.env.NEXT_PUBLIC_AUTH_PROFILE_ENDPOINT || '/auth/profile',
  },
  
  // Admin Management
  ADMIN: {
    BASE: process.env.NEXT_PUBLIC_ADMIN_BASE_ENDPOINT || '/admin',
    STATISTICS: process.env.NEXT_PUBLIC_ADMIN_STATISTICS_ENDPOINT || '/admin/statistics',
    SEARCH: process.env.NEXT_PUBLIC_ADMIN_SEARCH_ENDPOINT || '/admin/search',
  },
  
  // Coupon Management
  COUPONS: {
    BASE: process.env.NEXT_PUBLIC_COUPONS_BASE_ENDPOINT || '/coupons',
    GENERATE: process.env.NEXT_PUBLIC_COUPONS_GENERATE_ENDPOINT || '/coupons/generate',
    VALIDATE: process.env.NEXT_PUBLIC_COUPONS_VALIDATE_ENDPOINT || '/coupons/validate',
    STATISTICS: process.env.NEXT_PUBLIC_COUPONS_STATISTICS_ENDPOINT || '/coupons/statistics',
    BATCHES: process.env.NEXT_PUBLIC_COUPONS_BATCHES_ENDPOINT || '/coupons/batches',
    EXPORT: process.env.NEXT_PUBLIC_COUPONS_EXPORT_ENDPOINT || '/coupons/export',
  },
  
  // Submission Management
  SUBMISSIONS: {
    BASE: process.env.NEXT_PUBLIC_SUBMISSIONS_BASE_ENDPOINT || '/submissions',
    VALIDATE_COUPON: process.env.NEXT_PUBLIC_SUBMISSIONS_VALIDATE_COUPON_ENDPOINT || '/submissions/validate-coupon',
    STATISTICS: process.env.NEXT_PUBLIC_SUBMISSIONS_STATISTICS_ENDPOINT || '/submissions/statistics',
    WITHOUT_REWARDS: process.env.NEXT_PUBLIC_SUBMISSIONS_WITHOUT_REWARDS_ENDPOINT || '/submissions/without-rewards',
    ASSIGN_REWARD: process.env.NEXT_PUBLIC_SUBMISSIONS_ASSIGN_REWARD_ENDPOINT || '/submissions/assign-reward',
    BULK_ASSIGN: process.env.NEXT_PUBLIC_SUBMISSIONS_BULK_ASSIGN_ENDPOINT || '/submissions/bulk-assign-rewards',
  },
  
  // Reward Management
  REWARDS: {
    BASE: process.env.NEXT_PUBLIC_REWARDS_BASE_ENDPOINT || '/admin/reward-accounts',
    INVENTORY_STATS: process.env.NEXT_PUBLIC_REWARDS_INVENTORY_STATS_ENDPOINT || '/admin/reward-accounts/inventory/stats',
    DISTRIBUTION_ANALYTICS: process.env.NEXT_PUBLIC_REWARDS_DISTRIBUTION_ANALYTICS_ENDPOINT || '/admin/reward-accounts/distribution/analytics',
    AVAILABLE: process.env.NEXT_PUBLIC_REWARDS_AVAILABLE_ENDPOINT || '/admin/reward-accounts/available',
    ASSIGN: process.env.NEXT_PUBLIC_REWARDS_ASSIGN_ENDPOINT || '/admin/reward-accounts/assign',
  },
  
  // Analytics
  ANALYTICS: {
    SUMMARY: process.env.NEXT_PUBLIC_ANALYTICS_SUMMARY_ENDPOINT || '/data-management/analytics/summary',
    CONVERSION_RATES: process.env.NEXT_PUBLIC_ANALYTICS_CONVERSION_RATES_ENDPOINT || '/data-management/analytics/conversion-rates',
    PERFORMANCE: process.env.NEXT_PUBLIC_ANALYTICS_PERFORMANCE_ENDPOINT || '/data-management/analytics/performance',
    CAMPAIGNS: process.env.NEXT_PUBLIC_ANALYTICS_CAMPAIGNS_ENDPOINT || '/data-management/analytics/campaigns',
    REWARD_DISTRIBUTION: process.env.NEXT_PUBLIC_ANALYTICS_REWARD_DISTRIBUTION_ENDPOINT || '/data-management/analytics/reward-distribution',
    REWARD_INVENTORY: process.env.NEXT_PUBLIC_ANALYTICS_REWARD_INVENTORY_ENDPOINT || '/data-management/analytics/reward-inventory',
    REWARD_TRENDS: process.env.NEXT_PUBLIC_ANALYTICS_REWARD_TRENDS_ENDPOINT || '/data-management/analytics/reward-trends',
  },
  
  // Export
  EXPORT: {
    BASE: process.env.NEXT_PUBLIC_EXPORT_BASE_ENDPOINT || '/admin/export',
    SUBMISSIONS: process.env.NEXT_PUBLIC_EXPORT_SUBMISSIONS_ENDPOINT || '/admin/export/submissions',
    COUPONS: process.env.NEXT_PUBLIC_EXPORT_COUPONS_ENDPOINT || '/admin/export/coupons',
  },
};
```

## Performance Optimization

### Code Splitting and Lazy Loading

```typescript
// Lazy load admin components
const AdminDashboard = lazy(() => import('@/components/admin/AdminDashboard'));
const CouponManagement = lazy(() => import('@/components/admin/CouponManagement'));
const SubmissionManagement = lazy(() => import('@/components/admin/SubmissionManagement'));

// Route-based code splitting
const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="admin-layout">
      <AdminNavigation />
      <main className="admin-content">
        <Suspense fallback={<LoadingSpinner />}>
          {children}
        </Suspense>
      </main>
    </div>
  );
};
```

### Image Optimization

```typescript
// Optimized image component
import Image from 'next/image';

const OptimizedLogo = () => (
  <Image
    src="/logo.png"
    alt="Lottery System Logo"
    width={200}
    height={60}
    priority
    placeholder="blur"
    blurDataURL="data:image/jpeg;base64,..."
  />
);
```

### API Response Caching

```typescript
// SWR for data fetching and caching
import useSWR from 'swr';

const useDashboardStats = () => {
  const { data, error, mutate } = useSWR(
    '/api/admin/analytics/summary',
    apiClient.admin.getDashboardStats,
    {
      refreshInterval: 30000, // Refresh every 30 seconds
      revalidateOnFocus: false,
      dedupingInterval: 10000,
    }
  );

  return {
    stats: data?.data,
    loading: !error && !data,
    error,
    refresh: mutate,
  };
};
```

## Security Considerations

### Authentication Flow

```typescript
// Middleware for route protection
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      const payload = await verifyToken(token);
      if (!payload) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
    } catch (error) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
```

### Input Sanitization

```typescript
// XSS prevention utilities
import DOMPurify from 'isomorphic-dompurify';

export const sanitizeInput = (input: string): string => {
  return DOMPurify.sanitize(input, { ALLOWED_TAGS: [] });
};

export const sanitizeHtml = (html: string): string => {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em'],
    ALLOWED_ATTR: [],
  });
};
```

### CSRF Protection

```typescript
// CSRF token handling
export const generateCSRFToken = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

export const validateCSRFToken = (token: string, sessionToken: string): boolean => {
  return token === sessionToken;
};
```

## Accessibility Features

### ARIA Implementation

```typescript
// Accessible data table component
const AccessibleDataTable = ({ data, columns, caption }: DataTableProps) => {
  return (
    <div role="region" aria-labelledby="table-caption" tabIndex={0}>
      <table role="table" aria-label="Data table">
        <caption id="table-caption">{caption}</caption>
        <thead>
          <tr role="row">
            {columns.map((column, index) => (
              <th
                key={column.key}
                role="columnheader"
                aria-sort={getSortDirection(column.key)}
                tabIndex={0}
                onKeyDown={(e) => handleKeyDown(e, column.key)}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} role="row">
              {columns.map((column, colIndex) => (
                <td key={column.key} role="gridcell">
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

### Keyboard Navigation

```typescript
// Keyboard navigation hook
const useKeyboardNavigation = (items: any[], onSelect: (item: any) => void) => {
  const [focusedIndex, setFocusedIndex] = useState(0);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setFocusedIndex((prev) => Math.min(prev + 1, items.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setFocusedIndex((prev) => Math.max(prev - 1, 0));
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        onSelect(items[focusedIndex]);
        break;
      case 'Escape':
        setFocusedIndex(0);
        break;
    }
  }, [items, focusedIndex, onSelect]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return { focusedIndex, setFocusedIndex };
};
```

This comprehensive design provides a solid foundation for implementing a modern, accessible, and performant frontend for the lottery coupon management system. The architecture emphasizes maintainability, user experience, and security while leveraging the latest Next.js and React features.
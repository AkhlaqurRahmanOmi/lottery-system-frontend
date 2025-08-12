# Project Foundation Setup

This document outlines the core utilities and foundation setup completed for the Lottery Management System Frontend.

## Dependencies Installed

### Core Dependencies
- **@hookform/resolvers**: Form validation resolver for React Hook Form
- **react-hook-form**: Performant forms with easy validation
- **zod**: TypeScript-first schema validation
- **axios**: HTTP client for API requests
- **swr**: Data fetching library with caching
- **lucide-react**: Icon library
- **clsx**: Utility for constructing className strings
- **tailwind-merge**: Utility for merging Tailwind CSS classes
- **class-variance-authority**: Utility for creating component variants

### UI Components (Radix UI)
- **@radix-ui/react-dialog**: Modal dialogs
- **@radix-ui/react-toast**: Toast notifications
- **@radix-ui/react-dropdown-menu**: Dropdown menus
- **@radix-ui/react-select**: Select components
- **@radix-ui/react-checkbox**: Checkbox components
- **@radix-ui/react-label**: Label components
- **@radix-ui/react-slot**: Slot components for composition

## Configuration Files

### Environment Configuration
- **`.env.example`**: Template for environment variables
- **`.env.local`**: Local development environment variables
- **`lib/config.ts`**: Centralized configuration management

### Build Configuration
- **`tailwind.config.ts`**: Tailwind CSS configuration with design system
- **`tsconfig.json`**: TypeScript configuration (already existed)
- **`postcss.config.mjs`**: PostCSS configuration (already existed)

## Core Utilities Created

### 1. Type Definitions (`types/index.ts`)
- API response and error types
- Authentication types
- Coupon, submission, and reward types
- Form state and UI component types
- Data table and pagination types

### 2. API Client (`lib/api-client.ts`)
- Axios-based HTTP client with interceptors
- Automatic token management
- Request/response interceptors
- Retry logic with exponential backoff
- Error handling and token refresh

### 3. Error Handling (`lib/error-handler.ts`)
- Custom error classes (AppError, ValidationError, etc.)
- Error message mapping for user-friendly messages
- Global error handling utilities
- Operational vs programming error detection

### 4. Validation Schemas (`lib/validations.ts`)
- Zod schemas for all forms and API requests
- Login, admin creation, coupon generation schemas
- User submission and reward account schemas
- Search and filter parameter validation
- Form validation helper functions

### 5. Utility Functions (`lib/utils.ts`)
- Date formatting and relative time
- String manipulation utilities
- Debounce and throttle functions
- Deep cloning and empty value checking
- Email and phone validation
- File size formatting
- Retry mechanism with exponential backoff

### 6. Response Formatting (`lib/response-formatter.ts`)
- Consistent API response formatting
- Success and error response builders
- Pagination response formatting
- Type guards for response checking
- Data extraction utilities

### 7. Custom React Hooks (`hooks/`)
- **`use-api.ts`**: API call management with loading states
- **`use-local-storage.ts`**: localStorage and sessionStorage hooks
- **`use-debounce.ts`**: Value and callback debouncing

## Design System

### CSS Variables
Updated `app/globals.css` with comprehensive design system variables:
- Light and dark theme support
- Color palette (primary, secondary, muted, accent, destructive)
- Border radius and spacing variables
- Chart colors for data visualization

### Tailwind Configuration
- Extended color palette using CSS variables
- Responsive design utilities
- Component-friendly class structure

## Project Structure

```
├── app/                    # Next.js app directory
├── lib/                    # Core utilities and configuration
│   ├── api-client.ts      # HTTP client
│   ├── config.ts          # Environment configuration
│   ├── error-handler.ts   # Error handling utilities
│   ├── response-formatter.ts # API response formatting
│   ├── utils.ts           # General utilities
│   ├── validations.ts     # Zod validation schemas
│   └── index.ts           # Exports
├── hooks/                  # Custom React hooks
│   ├── use-api.ts         # API state management
│   ├── use-local-storage.ts # Storage hooks
│   ├── use-debounce.ts    # Debouncing hooks
│   └── index.ts           # Exports
├── types/                  # TypeScript type definitions
│   └── index.ts           # All type definitions
├── .env.example           # Environment variables template
├── .env.local             # Local environment variables
├── tailwind.config.ts     # Tailwind configuration
└── SETUP.md              # This documentation
```

## Environment Variables

The following environment variables are configured:

### API Configuration
- `NEXT_PUBLIC_API_BASE_URL`: Backend API base URL
- `NEXT_PUBLIC_WS_URL`: WebSocket URL for real-time updates

### Authentication
- `NEXT_PUBLIC_TOKEN_STORAGE_KEY`: localStorage key for auth token
- `NEXT_PUBLIC_REFRESH_TOKEN_STORAGE_KEY`: localStorage key for refresh token
- `NEXT_PUBLIC_SESSION_TIMEOUT`: Session timeout in milliseconds
- `NEXT_PUBLIC_TOKEN_REFRESH_BUFFER`: Token refresh buffer time

### UI Configuration
- `NEXT_PUBLIC_DEFAULT_PAGE_SIZE`: Default pagination size
- `NEXT_PUBLIC_MAX_PAGE_SIZE`: Maximum pagination size
- `NEXT_PUBLIC_DATE_FORMAT`: Date display format
- `NEXT_PUBLIC_DATETIME_FORMAT`: DateTime display format

### Feature Flags
- `NEXT_PUBLIC_ENABLE_REAL_TIME_UPDATES`: Enable WebSocket updates
- `NEXT_PUBLIC_ENABLE_BULK_OPERATIONS`: Enable bulk operations
- `NEXT_PUBLIC_ENABLE_ADVANCED_ANALYTICS`: Enable analytics features
- `NEXT_PUBLIC_ENABLE_EXPORT_FUNCTIONALITY`: Enable data export
- `NEXT_PUBLIC_ENABLE_DARK_MODE`: Enable dark mode support
- `NEXT_PUBLIC_ENABLE_NOTIFICATIONS`: Enable notifications

### Performance
- `NEXT_PUBLIC_API_TIMEOUT`: API request timeout
- `NEXT_PUBLIC_API_RETRY_ATTEMPTS`: Number of retry attempts
- `NEXT_PUBLIC_API_RETRY_DELAY`: Retry delay in milliseconds
- `NEXT_PUBLIC_CACHE_ENABLED`: Enable response caching
- `NEXT_PUBLIC_CACHE_TTL`: Cache time-to-live

## Next Steps

With the foundation setup complete, the next tasks in the implementation plan can now be executed:

1. **Task 2**: Implement authentication system
2. **Task 3**: Build shared UI component library
3. **Task 4**: Implement admin dashboard layout and navigation

All core utilities, types, and configuration are now in place to support the remaining implementation tasks.

## Build Verification

The project has been verified to build successfully:
- ✅ TypeScript compilation
- ✅ Next.js build process
- ✅ Tailwind CSS compilation
- ✅ All dependencies resolved
- ✅ Development server starts correctly

## Usage Examples

### API Client
```typescript
import { apiClient } from '@/lib/api-client';

// GET request
const response = await apiClient.get<Coupon[]>('/coupons');

// POST request
const newCoupon = await apiClient.post<Coupon>('/coupons', {
  count: 10,
  batchName: 'Summer Campaign'
});
```

### Validation
```typescript
import { validateForm, userSubmissionSchema } from '@/lib/validations';

const result = validateForm(userSubmissionSchema, formData);
if (result.success) {
  // Use result.data
} else {
  // Handle result.errors
}
```

### Custom Hooks
```typescript
import { useApi, useLocalStorage } from '@/hooks';

// API hook
const { data, loading, error, execute } = useApi(
  () => apiClient.get<DashboardStats>('/admin/stats'),
  { immediate: true }
);

// Storage hook
const [token, setToken] = useLocalStorage('auth_token', null);
```
# Authentication System Documentation

## Overview

The authentication system provides secure admin access to the Lottery Management System frontend. It implements JWT-based authentication with automatic token refresh, session management, and role-based access control.

## Architecture

### Components

1. **AuthContext** (`contexts/auth-context.tsx`)
   - Manages global authentication state
   - Handles login, logout, and token refresh
   - Provides authentication hooks

2. **LoginForm** (`components/forms/login-form.tsx`)
   - Secure login interface with validation
   - Form handling with error display
   - Integration with toast notifications

3. **ProtectedRoute** (`components/auth/protected-route.tsx`)
   - Route protection wrapper
   - Role-based access control
   - Automatic redirects for unauthorized access

4. **Middleware** (`middleware.ts`)
   - Server-side route protection
   - API endpoint authentication
   - Automatic redirects

## Features

### 1. Secure Authentication
- JWT token-based authentication
- Secure token storage in localStorage
- Automatic token refresh before expiration
- Session timeout handling

### 2. Form Validation
- Client-side validation using Zod schemas
- Real-time error feedback
- Secure credential handling

### 3. Route Protection
- Protected admin routes
- Role-based access control (ADMIN, SUPER_ADMIN)
- Automatic redirects for unauthorized access
- Loading states during authentication checks

### 4. Session Management
- Automatic session timeout
- Token refresh mechanism
- Secure logout with token invalidation
- Persistent login state across browser sessions

### 5. Error Handling
- User-friendly error messages
- Toast notifications for feedback
- Graceful handling of network errors
- Fallback UI for authentication failures

## Usage

### Basic Setup

```tsx
// Wrap your app with AuthProvider
import { AuthProvider } from '@/contexts/auth-context';
import { ToastProvider } from '@/components/ui/toast';

export default function RootLayout({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ToastProvider>
  );
}
```

### Using Authentication Hooks

```tsx
import { useAuth, useIsAuthenticated, useCurrentAdmin } from '@/contexts/auth-context';

function MyComponent() {
  const { state, login, logout } = useAuth();
  const isAuthenticated = useIsAuthenticated();
  const admin = useCurrentAdmin();

  // Access authentication state
  if (state.loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <div>Please log in</div>;

  return <div>Welcome, {admin?.username}!</div>;
}
```

### Protecting Routes

```tsx
import ProtectedRoute from '@/components/auth/protected-route';

function AdminPage() {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <div>Admin content here</div>
    </ProtectedRoute>
  );
}

// Or using HOC
import { withAuth } from '@/components/auth/protected-route';

const AdminPage = withAuth(MyComponent, { requiredRole: 'ADMIN' });
```

### Login Form

```tsx
import LoginForm from '@/components/forms/login-form';

function LoginPage() {
  return (
    <LoginForm 
      onSuccess={() => console.log('Login successful')}
      redirectTo="/admin/dashboard"
    />
  );
}
```

## API Integration

### Authentication Endpoints

The system expects the following API endpoints:

- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Token refresh
- `GET /auth/profile` - Get user profile

### Request/Response Format

```typescript
// Login Request
interface LoginCredentials {
  username: string;
  password: string;
}

// Auth Response
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  admin: AdminProfile;
  expiresIn: number;
}

// Admin Profile
interface AdminProfile {
  id: number;
  username: string;
  email: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
  lastLogin: string;
}
```

## Configuration

### Environment Variables

```env
# Authentication Configuration
NEXT_PUBLIC_TOKEN_STORAGE_KEY=lottery_auth_token
NEXT_PUBLIC_REFRESH_TOKEN_STORAGE_KEY=lottery_refresh_token
NEXT_PUBLIC_SESSION_TIMEOUT=3600000
NEXT_PUBLIC_TOKEN_REFRESH_BUFFER=300000
```

### Token Management

- **Access Token**: Stored in memory and localStorage
- **Refresh Token**: Stored in localStorage only
- **Automatic Refresh**: Tokens are refreshed 5 minutes before expiration
- **Session Timeout**: Configurable session timeout (default: 1 hour)

## Security Features

### 1. Token Security
- JWT tokens with expiration
- Secure storage in localStorage
- Automatic token cleanup on logout
- Token validation on each request

### 2. Route Protection
- Server-side middleware protection
- Client-side route guards
- Role-based access control
- Automatic redirects for unauthorized access

### 3. Session Management
- Configurable session timeout
- Automatic logout on inactivity
- Token refresh before expiration
- Secure logout with server-side invalidation

### 4. Error Handling
- No sensitive information in error messages
- Graceful degradation on auth failures
- User-friendly error feedback
- Proper error logging

## Testing

### Test Credentials (Development Only)
- Username: `admin`
- Password: `password`

### Running Tests

```bash
npm test -- auth.test.tsx
```

## Troubleshooting

### Common Issues

1. **Token Refresh Failures**
   - Check network connectivity
   - Verify refresh token validity
   - Check server-side token validation

2. **Redirect Loops**
   - Verify middleware configuration
   - Check protected route setup
   - Ensure proper authentication state

3. **Session Timeout Issues**
   - Check session timeout configuration
   - Verify token expiration times
   - Check automatic refresh settings

### Debug Mode

Enable debug mode in development:

```env
NEXT_PUBLIC_DEBUG=true
```

This will log authentication events to the console for debugging.

## Future Enhancements

1. **Multi-factor Authentication (MFA)**
2. **Remember Me functionality**
3. **Password reset flow**
4. **Account lockout protection**
5. **Audit logging**
6. **SSO integration**
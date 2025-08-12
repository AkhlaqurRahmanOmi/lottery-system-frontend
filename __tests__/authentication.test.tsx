import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/contexts/auth-context';
import LoginForm from '@/components/forms/login-form';
import { ToastProvider } from '@/components/ui/toast';

// Mock API client
jest.mock('@/lib/api-client', () => ({
  apiClient: {
    post: jest.fn(),
    get: jest.fn(),
    getToken: jest.fn(),
    setToken: jest.fn(),
    clearToken: jest.fn(),
  },
}));

// Test component to access auth context
function TestAuthComponent() {
  const { state, login, logout } = useAuth();

  return (
    <div>
      <div data-testid="auth-status">
        {state.loading ? 'loading' : state.isAuthenticated ? 'authenticated' : 'not-authenticated'}
      </div>
      <div data-testid="admin-info">
        {state.admin ? state.admin.username : 'no-admin'}
      </div>
      <button onClick={() => login({ username: 'test', password: 'test' })}>
        Login
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe('Authentication System', () => {
  const renderWithProviders = (component: React.ReactElement) => {
    return render(
      <ToastProvider>
        <AuthProvider>
          {component}
        </AuthProvider>
      </ToastProvider>
    );
  };

  it('should render auth context correctly', () => {
    renderWithProviders(<TestAuthComponent />);

    expect(screen.getByTestId('auth-status')).toBeInTheDocument();
    expect(screen.getByTestId('admin-info')).toBeInTheDocument();
  });

  it('should render login form', () => {
    renderWithProviders(<LoginForm />);

    expect(screen.getByText('Admin Login')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('should have required form fields', () => {
    renderWithProviders(<LoginForm />);

    const usernameInput = screen.getByPlaceholderText('Enter your username');
    const passwordInput = screen.getByPlaceholderText('Enter your password');
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    
    // Check that form fields have required attribute
    expect(usernameInput).toHaveAttribute('required');
    expect(passwordInput).toHaveAttribute('required');
    expect(submitButton).toHaveAttribute('type', 'submit');
  });

  it('should handle form input changes', () => {
    renderWithProviders(<LoginForm />);

    const usernameInput = screen.getByPlaceholderText('Enter your username');
    const passwordInput = screen.getByPlaceholderText('Enter your password');

    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'testpass' } });

    expect(usernameInput).toHaveValue('testuser');
    expect(passwordInput).toHaveValue('testpass');
  });
});
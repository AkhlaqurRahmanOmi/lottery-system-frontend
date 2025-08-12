import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { AuthProvider } from '@/contexts/auth-context';
import { ToastProvider } from '@/components/ui/toast';
import DashboardStats from '@/components/admin/dashboard-stats';
import AdminProfile from '@/components/admin/admin-profile';

// Mock admin data
const mockAdmin = {
  id: 1,
  username: 'testadmin',
  email: 'admin@test.com',
  role: 'ADMIN' as const,
  lastLogin: '2024-01-01T00:00:00.000Z',
};

// Mock the auth context
jest.mock('@/contexts/auth-context', () => ({
  ...jest.requireActual('@/contexts/auth-context'),
  useCurrentAdmin: () => mockAdmin,
}));

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <ToastProvider>
      <AuthProvider>
        {component}
      </AuthProvider>
    </ToastProvider>
  );
};

describe('Admin Dashboard Components', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('DashboardStats', () => {
    it('should render loading state initially', () => {
      renderWithProviders(<DashboardStats />);
      
      // Should show loading spinners
      expect(screen.getAllByRole('status')).toHaveLength(7); // 7 stat cards
    });

    it('should render statistics after loading', async () => {
      renderWithProviders(<DashboardStats />);
      
      // Fast-forward time to complete the mock API call
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      
      // Wait for mock data to load
      await waitFor(() => {
        expect(screen.getByText('150')).toBeInTheDocument(); // Total coupons
        expect(screen.getByText('120')).toBeInTheDocument(); // Active coupons
        expect(screen.getByText('25')).toBeInTheDocument(); // Total submissions
        expect(screen.getByText('20.0%')).toBeInTheDocument(); // Conversion rate
      });
    });

    it('should render recent activity section', async () => {
      renderWithProviders(<DashboardStats />);
      
      // Fast-forward time to complete the mock API call
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      
      await waitFor(() => {
        expect(screen.getByText('Recent Activity (Last 24 Hours)')).toBeInTheDocument();
        expect(screen.getByText('New Submissions')).toBeInTheDocument();
        expect(screen.getByText('New Redemptions')).toBeInTheDocument();
        expect(screen.getByText('Rewards Assigned')).toBeInTheDocument();
      });
    });
  });

  describe('AdminProfile', () => {
    it('should render admin profile information', () => {
      renderWithProviders(<AdminProfile />);
      
      expect(screen.getByText('Admin Profile')).toBeInTheDocument();
      expect(screen.getByText('testadmin')).toBeInTheDocument();
      expect(screen.getByText('admin@test.com')).toBeInTheDocument();
      expect(screen.getByText('ADMIN')).toBeInTheDocument();
    });

    it('should have edit profile button', () => {
      renderWithProviders(<AdminProfile />);
      
      expect(screen.getByText('Edit Profile')).toBeInTheDocument();
    });

    it('should display last login date', () => {
      renderWithProviders(<AdminProfile />);
      
      expect(screen.getByText('Last Login')).toBeInTheDocument();
      // The exact date format may vary, so just check that some date is displayed
      expect(screen.getByText(/2024/)).toBeInTheDocument();
    });
  });
});
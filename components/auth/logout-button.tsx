'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/components/ui/toast';
import Button from '@/components/ui/button';

interface LogoutButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showConfirmation?: boolean;
}

export default function LogoutButton({
  variant = 'ghost',
  size = 'md',
  className = '',
  showConfirmation = true,
}: LogoutButtonProps) {
  const { logout } = useAuth();
  const { success: showSuccess, error: showError } = useToast();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (showConfirmation) {
      const confirmed = window.confirm('Are you sure you want to log out?');
      if (!confirmed) return;
    }

    try {
      setIsLoggingOut(true);
      await logout();
      showSuccess('Logged out successfully', 'You have been securely logged out.');
    } catch (error) {
      showError('Logout failed', 'There was an error logging out. Please try again.');
      console.error('Logout error:', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleLogout}
      loading={isLoggingOut}
      disabled={isLoggingOut}
      className={className}
    >
      {isLoggingOut ? 'Logging out...' : 'Logout'}
    </Button>
  );
}
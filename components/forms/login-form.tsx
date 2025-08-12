'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { useForm } from '@/hooks/use-form';
import { useToast } from '@/components/ui/toast';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { loginSchema, LoginFormData } from '@/lib/validations';
import { ErrorHandler } from '@/lib/error-handler';

interface LoginFormProps {
  onSuccess?: () => void;
  redirectTo?: string;
}

export default function LoginForm({ onSuccess, redirectTo = '/admin' }: LoginFormProps) {
  const router = useRouter();
  const { login } = useAuth();
  const { error: showError, success: showSuccess } = useToast();

  const form = useForm<LoginFormData>({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      try {
        await login(values);
        showSuccess('Login successful', 'Welcome back!');
        
        if (onSuccess) {
          onSuccess();
        } else {
          router.push(redirectTo);
        }
      } catch (error) {
        const errorMessage = ErrorHandler.getErrorMessage(error);
        showError('Login failed', errorMessage);
      }
    },
  });

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white shadow-lg rounded-lg px-8 py-6">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to access the admin dashboard
          </p>
        </div>

        <form onSubmit={form.handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
              <span className="text-red-500 ml-1">*</span>
            </label>
            <input
              id="username"
              type="text"
              className={`
                block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
                ${form.touched.username && form.errors.username
                  ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 text-gray-900'
                }
              `}
              placeholder="Enter your username"
              value={form.values.username}
              onChange={(e) => form.handleChange('username')(e.target.value)}
              onBlur={form.handleBlur('username')}
              disabled={form.isSubmitting}
              required
            />
            {form.touched.username && form.errors.username && (
              <p className="text-sm text-red-600" role="alert">
                {form.errors.username}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
              <span className="text-red-500 ml-1">*</span>
            </label>
            <input
              id="password"
              type="password"
              className={`
                block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
                ${form.touched.password && form.errors.password
                  ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 text-gray-900'
                }
              `}
              placeholder="Enter your password"
              value={form.values.password}
              onChange={(e) => form.handleChange('password')(e.target.value)}
              onBlur={form.handleBlur('password')}
              disabled={form.isSubmitting}
              required
            />
            {form.touched.password && form.errors.password && (
              <p className="text-sm text-red-600" role="alert">
                {form.errors.password}
              </p>
            )}
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={form.isSubmitting}
              disabled={form.isSubmitting}
              className="w-full"
            >
              {form.isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Secure admin access only. Unauthorized access is prohibited.
          </p>
        </div>
      </div>
    </div>
  );
}
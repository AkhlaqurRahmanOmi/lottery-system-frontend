'use client';

import React, { useState } from 'react';
import { useCurrentAdmin } from '@/contexts/auth-context';
import Card from '@/components/ui/card';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import Modal from '@/components/ui/modal';
import { useForm } from '@/hooks/use-form';
import { useToast } from '@/components/ui/toast';

interface AdminProfile {
  id: number;
  username: string;
  email: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
  lastLogin: string;
}

interface ProfileUpdateData {
  email: string;
  currentPassword: string;
  newPassword?: string;
  confirmPassword?: string;
}

const UserIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const PencilIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
  </svg>
);

export default function AdminProfile() {
  const admin = useCurrentAdmin();
  const { success: showSuccess, error: showError } = useToast();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const {
    values,
    errors,
    touched,
    isValid,
    handleChange,
    handleBlur,
    setFieldError,
    reset,
  } = useForm<ProfileUpdateData>({
    initialValues: {
      email: admin?.email || '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const handleEditProfile = () => {
    reset();
    setIsEditModalOpen(true);
  };

  const handleUpdateProfile = async () => {
    if (!admin) return;

    // Basic validation
    if (!values.email) {
      setFieldError('email', 'Email is required');
      return;
    }
    if (!values.currentPassword) {
      setFieldError('currentPassword', 'Current password is required');
      return;
    }
    if (values.newPassword && values.newPassword.length < 8) {
      setFieldError('newPassword', 'New password must be at least 8 characters');
      return;
    }
    if (values.newPassword && values.newPassword !== values.confirmPassword) {
      setFieldError('confirmPassword', 'Passwords do not match');
      return;
    }

    setIsUpdating(true);
    try {
      // For now, we'll simulate the API call
      // In a real implementation, this would call the actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      showSuccess('Profile updated successfully');
      setIsEditModalOpen(false);
      
      // In a real implementation, you would refresh the admin data
      // window.location.reload();
    } catch (error: any) {
      console.error('Failed to update profile:', error);
      showError('Failed to update profile. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  if (!admin) {
    return null;
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return 'bg-purple-100 text-purple-800';
      case 'ADMIN':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">Admin Profile</h3>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleEditProfile}
            className="flex items-center space-x-2"
          >
            <PencilIcon className="h-4 w-4" />
            <span>Edit Profile</span>
          </Button>
        </div>

        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
              <UserIcon className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500">Username</label>
                <p className="text-sm text-gray-900">{admin.username}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Email</label>
                <p className="text-sm text-gray-900">{admin.email}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Role</label>
                <div className="mt-1">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(admin.role)}`}>
                    {admin.role.replace('_', ' ')}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Last Login</label>
                <p className="text-sm text-gray-900">
                  {new Date(admin.lastLogin).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Profile"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <Input
              label="Username"
              type="text"
              value={admin.username}
              onChange={() => {}} // No-op since it's disabled
              disabled
              className="bg-gray-50"
            />
            <p className="text-xs text-gray-500 mt-1">Username cannot be changed</p>
          </div>

          <div>
            <Input
              label="Email"
              type="email"
              value={values.email}
              onChange={handleChange('email')}
              error={touched.email ? errors.email : undefined}
              required
            />
          </div>

          <div className="border-t pt-4">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Change Password</h4>
            
            <div className="space-y-3">
              <Input
                label="Current Password"
                type="password"
                value={values.currentPassword}
                onChange={handleChange('currentPassword')}
                error={touched.currentPassword ? errors.currentPassword : undefined}
                required
              />

              <Input
                label="New Password (optional)"
                type="password"
                value={values.newPassword || ''}
                onChange={handleChange('newPassword')}
                error={touched.newPassword ? errors.newPassword : undefined}
                placeholder="Leave blank to keep current password"
              />

              {values.newPassword && (
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={values.confirmPassword || ''}
                  onChange={handleChange('confirmPassword')}
                  error={touched.confirmPassword ? errors.confirmPassword : undefined}
                  required
                />
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-6">
          <Button
            variant="secondary"
            onClick={() => setIsEditModalOpen(false)}
            disabled={isUpdating}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpdateProfile}
            disabled={isUpdating}
            loading={isUpdating}
          >
            Update Profile
          </Button>
        </div>
      </Modal>
    </>
  );
}
import { z } from 'zod';

// Authentication validation schemas
export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

export const adminCreateSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must be less than 50 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z
    .string()
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  role: z.enum(['ADMIN', 'SUPER_ADMIN'], {
    message: 'Please select a valid role',
  }),
});

// Coupon validation schemas
export const couponGenerationSchema = z.object({
  count: z
    .number()
    .min(1, 'Must generate at least 1 coupon')
    .max(1000, 'Cannot generate more than 1000 coupons at once'),
  batchName: z
    .string()
    .min(1, 'Batch name is required')
    .max(100, 'Batch name must be less than 100 characters')
    .optional(),
  codeLength: z
    .number()
    .min(8, 'Code length must be at least 8 characters')
    .max(12, 'Code length cannot exceed 12 characters')
    .optional(),
  expiresAt: z
    .string()
    .datetime('Please enter a valid date and time')
    .optional()
    .refine((date) => {
      if (!date) return true;
      return new Date(date) > new Date();
    }, 'Expiration date must be in the future'),
  prefix: z
    .string()
    .max(4, 'Prefix cannot exceed 4 characters')
    .regex(/^[A-Z0-9]*$/, 'Prefix can only contain uppercase letters and numbers')
    .optional(),
});

export const couponValidationSchema = z.object({
  couponCode: z
    .string()
    .min(1, 'Coupon code is required')
    .min(8, 'Coupon code must be at least 8 characters')
    .max(12, 'Coupon code cannot exceed 12 characters')
    .regex(/^[A-Z0-9]+$/, 'Coupon code can only contain uppercase letters and numbers'),
});

// User submission validation schemas
export const userSubmissionSchema = z.object({
  couponCode: z
    .string()
    .min(1, 'Coupon code is required'),
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number')
    .refine((phone) => {
      const cleaned = phone.replace(/\D/g, '');
      return cleaned.length >= 10 && cleaned.length <= 15;
    }, 'Phone number must be between 10 and 15 digits'),
  address: z
    .string()
    .min(1, 'Address is required')
    .min(10, 'Please provide a complete address')
    .max(500, 'Address must be less than 500 characters'),
  productExperience: z
    .string()
    .min(1, 'Product experience is required')
    .min(10, 'Please share your experience (minimum 10 characters)')
    .max(1000, 'Product experience must be less than 1000 characters'),
});

// Reward account validation schemas
export const rewardAccountSchema = z.object({
  serviceName: z
    .string()
    .min(1, 'Service name is required')
    .max(100, 'Service name must be less than 100 characters'),
  accountType: z
    .string()
    .min(1, 'Account type is required')
    .max(50, 'Account type must be less than 50 characters'),
  category: z.enum([
    'STREAMING_SERVICE',
    'GIFT_CARD',
    'SUBSCRIPTION',
    'DIGITAL_PRODUCT',
    'OTHER'
  ], {
    message: 'Please select a valid category',
  }),
  credentials: z.object({
    username: z.string().optional(),
    password: z.string().optional(),
    email: z.string().email().optional(),
  }).refine((data) => {
    return data.username || data.password || data.email;
  }, {
    message: 'At least one credential field is required',
  }),
  description: z
    .string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
  value: z
    .number()
    .min(0, 'Value must be a positive number')
    .optional(),
  expiresAt: z
    .string()
    .datetime('Please enter a valid date and time')
    .optional()
    .refine((date) => {
      if (!date) return true;
      return new Date(date) > new Date();
    }, 'Expiration date must be in the future'),
});

// Search and filter validation schemas
export const searchParamsSchema = z.object({
  page: z
    .number()
    .min(1, 'Page must be at least 1')
    .optional(),
  limit: z
    .number()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .optional(),
  search: z
    .string()
    .max(255, 'Search term must be less than 255 characters')
    .optional(),
  sortBy: z
    .string()
    .max(50, 'Sort field must be less than 50 characters')
    .optional(),
  sortOrder: z
    .enum(['asc', 'desc'])
    .optional(),
});

export const couponListParamsSchema = searchParamsSchema.extend({
  status: z
    .enum(['ACTIVE', 'REDEEMED', 'EXPIRED', 'DEACTIVATED'])
    .optional(),
  batchId: z
    .string()
    .max(100, 'Batch ID must be less than 100 characters')
    .optional(),
  createdBy: z
    .number()
    .min(1, 'Created by must be a valid user ID')
    .optional(),
});

export const submissionListParamsSchema = searchParamsSchema.extend({
  hasReward: z
    .boolean()
    .optional(),
});

export const rewardListParamsSchema = searchParamsSchema.extend({
  category: z
    .enum(['STREAMING_SERVICE', 'GIFT_CARD', 'SUBSCRIPTION', 'DIGITAL_PRODUCT', 'OTHER'])
    .optional(),
  status: z
    .enum(['AVAILABLE', 'ASSIGNED', 'EXPIRED', 'DEACTIVATED'])
    .optional(),
  assignedToUserId: z
    .number()
    .min(1, 'Assigned to user ID must be a valid user ID')
    .optional(),
  createdBy: z
    .number()
    .min(1, 'Created by must be a valid user ID')
    .optional(),
});

// Export and bulk operation schemas
export const exportSchema = z.object({
  format: z.enum(['CSV', 'EXCEL', 'PDF'], {
    message: 'Please select a valid export format',
  }),
  dateFrom: z
    .string()
    .datetime('Please enter a valid start date')
    .optional(),
  dateTo: z
    .string()
    .datetime('Please enter a valid end date')
    .optional(),
  includeMetadata: z
    .boolean()
    .optional(),
}).refine((data) => {
  if (data.dateFrom && data.dateTo) {
    return new Date(data.dateFrom) <= new Date(data.dateTo);
  }
  return true;
}, {
  message: 'Start date must be before end date',
  path: ['dateTo'],
});

export const bulkAssignRewardSchema = z.object({
  submissionIds: z
    .array(z.number().min(1, 'Invalid submission ID'))
    .min(1, 'At least one submission must be selected')
    .max(100, 'Cannot assign rewards to more than 100 submissions at once'),
  rewardAccountIds: z
    .array(z.number().min(1, 'Invalid reward account ID'))
    .min(1, 'At least one reward account must be selected'),
  notes: z
    .string()
    .max(500, 'Notes must be less than 500 characters')
    .optional(),
});

// Form validation helper types
export type LoginFormData = z.infer<typeof loginSchema>;
export type AdminCreateFormData = z.infer<typeof adminCreateSchema>;
export type CouponGenerationFormData = z.infer<typeof couponGenerationSchema>;
export type CouponValidationFormData = z.infer<typeof couponValidationSchema>;
export type UserSubmissionFormData = z.infer<typeof userSubmissionSchema>;
export type RewardAccountFormData = z.infer<typeof rewardAccountSchema>;
export type SearchParamsData = z.infer<typeof searchParamsSchema>;
export type CouponListParamsData = z.infer<typeof couponListParamsSchema>;
export type SubmissionListParamsData = z.infer<typeof submissionListParamsSchema>;
export type RewardListParamsData = z.infer<typeof rewardListParamsSchema>;
export type ExportFormData = z.infer<typeof exportSchema>;
export type BulkAssignRewardFormData = z.infer<typeof bulkAssignRewardSchema>;

// Validation helper functions
export function validateForm<T>(schema: z.ZodSchema<T>, data: unknown): {
  success: boolean;
  data?: T;
  errors?: Record<string, string>;
} {
  try {
    const validatedData = schema.parse(data);
    return { success: true, data: validatedData };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.issues.forEach((err) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });
      return { success: false, errors };
    }
    return { success: false, errors: { general: 'Validation failed' } };
  }
}

export function getFieldError(errors: Record<string, string> | undefined, field: string): string | undefined {
  return errors?.[field];
}
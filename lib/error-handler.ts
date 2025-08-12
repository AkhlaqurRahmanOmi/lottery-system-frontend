import { ApiError } from '@/types';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(
    message: string,
    statusCode: number = 500,
    code: string = 'INTERNAL_ERROR',
    isOperational: boolean = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;

    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, field?: string) {
    super(message, 400, 'VALIDATION_ERROR');
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication required') {
    super(message, 401, 'AUTHENTICATION_ERROR');
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Insufficient permissions') {
    super(message, 403, 'AUTHORIZATION_ERROR');
    this.name = 'AuthorizationError';
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 404, 'NOT_FOUND_ERROR');
    this.name = 'NotFoundError';
  }
}

export class ConflictError extends AppError {
  constructor(message: string = 'Resource conflict') {
    super(message, 409, 'CONFLICT_ERROR');
    this.name = 'ConflictError';
  }
}

export class NetworkError extends AppError {
  constructor(message: string = 'Network error occurred') {
    super(message, 0, 'NETWORK_ERROR');
    this.name = 'NetworkError';
  }
}

/**
 * Error handler utility class
 */
export class ErrorHandler {
  /**
   * Convert API error to user-friendly message
   */
  static getErrorMessage(error: ApiError | Error | unknown): string {
    if (error instanceof AppError) {
      return error.message;
    }

    if (error && typeof error === 'object' && 'error' in error) {
      const apiError = error as ApiError;
      return this.handleApiError(apiError);
    }

    if (error instanceof Error) {
      return error.message;
    }

    return 'An unexpected error occurred. Please try again.';
  }

  /**
   * Handle specific API error codes
   */
  private static handleApiError(error: ApiError): string {
    const { code, message } = error.error;

    switch (code) {
      // Authentication errors
      case 'INVALID_CREDENTIALS':
        return 'Invalid username or password. Please try again.';
      case 'TOKEN_EXPIRED':
        return 'Your session has expired. Please log in again.';
      case 'UNAUTHORIZED':
        return 'Please log in to continue.';
      case 'FORBIDDEN':
        return 'You do not have permission to perform this action.';

      // Coupon errors
      case 'COUPON_NOT_FOUND':
        return 'Coupon code not found. Please check and try again.';
      case 'COUPON_EXPIRED':
        return 'This coupon has expired and cannot be redeemed.';
      case 'COUPON_ALREADY_REDEEMED':
        return 'This coupon has already been used.';
      case 'COUPON_DEACTIVATED':
        return 'This coupon is no longer active.';
      case 'INVALID_COUPON_CODE':
        return 'Invalid coupon code format. Please check and try again.';

      // Submission errors
      case 'DUPLICATE_SUBMISSION':
        return 'You have already submitted information for this coupon.';
      case 'SUBMISSION_NOT_FOUND':
        return 'Submission not found.';
      case 'INVALID_SUBMISSION_DATA':
        return 'Please check your information and try again.';

      // Reward errors
      case 'REWARD_NOT_AVAILABLE':
        return 'No rewards are currently available for assignment.';
      case 'REWARD_ALREADY_ASSIGNED':
        return 'This reward has already been assigned to another user.';
      case 'INSUFFICIENT_REWARDS':
        return 'Not enough rewards available for this operation.';

      // Validation errors
      case 'VALIDATION_ERROR':
        return message || 'Please check your input and try again.';
      case 'MISSING_REQUIRED_FIELD':
        return 'Please fill in all required fields.';
      case 'INVALID_EMAIL_FORMAT':
        return 'Please enter a valid email address.';
      case 'INVALID_PHONE_FORMAT':
        return 'Please enter a valid phone number.';

      // Network errors
      case 'NETWORK_ERROR':
        return 'Network error. Please check your connection and try again.';
      case 'TIMEOUT_ERROR':
        return 'Request timed out. Please try again.';
      case 'SERVER_ERROR':
        return 'Server error occurred. Please try again later.';

      // Rate limiting
      case 'RATE_LIMIT_EXCEEDED':
        return 'Too many requests. Please wait a moment and try again.';

      // Generic errors
      case 'INTERNAL_ERROR':
        return 'An internal error occurred. Please try again later.';
      case 'SERVICE_UNAVAILABLE':
        return 'Service is temporarily unavailable. Please try again later.';

      default:
        return message || 'An unexpected error occurred. Please try again.';
    }
  }

  /**
   * Log error for debugging (in development) or monitoring (in production)
   */
  static logError(error: Error | ApiError | unknown, context?: string): void {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error occurred:', {
        context,
        error,
        stack: error instanceof Error ? error.stack : undefined,
        timestamp: new Date().toISOString(),
      });
    }

    // In production, you would send this to your error monitoring service
    // Example: Sentry, LogRocket, etc.
  }

  /**
   * Check if error is operational (expected) or programming error
   */
  static isOperationalError(error: Error): boolean {
    if (error instanceof AppError) {
      return error.isOperational;
    }
    return false;
  }

  /**
   * Get error status code
   */
  static getStatusCode(error: Error | ApiError | unknown): number {
    if (error instanceof AppError) {
      return error.statusCode;
    }

    if (error && typeof error === 'object' && 'statusCode' in error) {
      return (error as ApiError).statusCode;
    }

    return 500;
  }

  /**
   * Check if error should trigger a retry
   */
  static shouldRetry(error: Error | ApiError | unknown): boolean {
    const statusCode = this.getStatusCode(error);
    
    // Retry on network errors and 5xx server errors
    return statusCode === 0 || (statusCode >= 500 && statusCode < 600);
  }
}

/**
 * Global error boundary error handler
 */
export function handleGlobalError(error: Error, errorInfo?: any): void {
  ErrorHandler.logError(error, 'Global Error Boundary');
  
  // You can also send error to monitoring service here
  // Example: Sentry.captureException(error, { extra: errorInfo });
}

/**
 * Promise rejection handler
 */
export function handleUnhandledRejection(reason: any): void {
  ErrorHandler.logError(reason, 'Unhandled Promise Rejection');
  
  // You can also send error to monitoring service here
}
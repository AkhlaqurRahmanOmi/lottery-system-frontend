import { ApiResponse, ApiError } from '@/types';

/**
 * Response formatter utility for consistent API response handling
 */
export class ResponseFormatter {
  /**
   * Format successful response
   */
  static success<T>(
    data: T,
    message?: string,
    statusCode: number = 200,
    pagination?: {
      currentPage: number;
      totalPages: number;
      totalItems: number;
      itemsPerPage: number;
      hasNext: boolean;
      hasPrev: boolean;
    }
  ): ApiResponse<T> {
    return {
      success: true,
      statusCode,
      message,
      data,
      meta: {
        timestamp: new Date().toISOString(),
        traceId: this.generateTraceId(),
        version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
      },
      pagination,
    };
  }

  /**
   * Format error response
   */
  static error(
    code: string,
    message: string,
    statusCode: number = 500,
    details?: any[],
    hint?: string
  ): ApiError {
    return {
      success: false,
      statusCode,
      error: {
        code,
        message,
        details,
        hint,
      },
      meta: {
        timestamp: new Date().toISOString(),
        traceId: this.generateTraceId(),
        version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
      },
    };
  }

  /**
   * Format validation error response
   */
  static validationError(
    errors: Record<string, string>,
    message: string = 'Validation failed'
  ): ApiError {
    const details = Object.entries(errors).map(([field, error]) => ({
      field,
      message: error,
    }));

    return this.error('VALIDATION_ERROR', message, 400, details);
  }

  /**
   * Format not found error response
   */
  static notFound(resource: string = 'Resource'): ApiError {
    return this.error(
      'NOT_FOUND',
      `${resource} not found`,
      404,
      undefined,
      `Please check the ${resource.toLowerCase()} identifier and try again`
    );
  }

  /**
   * Format unauthorized error response
   */
  static unauthorized(message: string = 'Authentication required'): ApiError {
    return this.error(
      'UNAUTHORIZED',
      message,
      401,
      undefined,
      'Please log in to access this resource'
    );
  }

  /**
   * Format forbidden error response
   */
  static forbidden(message: string = 'Insufficient permissions'): ApiError {
    return this.error(
      'FORBIDDEN',
      message,
      403,
      undefined,
      'You do not have permission to perform this action'
    );
  }

  /**
   * Format conflict error response
   */
  static conflict(message: string, hint?: string): ApiError {
    return this.error('CONFLICT', message, 409, undefined, hint);
  }

  /**
   * Format rate limit error response
   */
  static rateLimitExceeded(
    message: string = 'Rate limit exceeded',
    retryAfter?: number
  ): ApiError {
    const hint = retryAfter
      ? `Please wait ${retryAfter} seconds before trying again`
      : 'Please wait a moment before trying again';

    return this.error('RATE_LIMIT_EXCEEDED', message, 429, undefined, hint);
  }

  /**
   * Format server error response
   */
  static serverError(
    message: string = 'Internal server error',
    details?: any[]
  ): ApiError {
    return this.error(
      'INTERNAL_ERROR',
      message,
      500,
      details,
      'Please try again later or contact support if the problem persists'
    );
  }

  /**
   * Format service unavailable error response
   */
  static serviceUnavailable(
    message: string = 'Service temporarily unavailable'
  ): ApiError {
    return this.error(
      'SERVICE_UNAVAILABLE',
      message,
      503,
      undefined,
      'Please try again in a few minutes'
    );
  }

  /**
   * Format paginated response
   */
  static paginated<T>(
    data: T[],
    currentPage: number,
    itemsPerPage: number,
    totalItems: number,
    message?: string
  ): ApiResponse<T[]> {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const hasNext = currentPage < totalPages;
    const hasPrev = currentPage > 1;

    return this.success(
      data,
      message,
      200,
      {
        currentPage,
        totalPages,
        totalItems,
        itemsPerPage,
        hasNext,
        hasPrev,
      }
    );
  }

  /**
   * Extract data from API response
   */
  static extractData<T>(response: ApiResponse<T>): T {
    return response.data;
  }

  /**
   * Extract pagination info from API response
   */
  static extractPagination(response: ApiResponse<any>) {
    return response.pagination;
  }

  /**
   * Check if response is successful
   */
  static isSuccess<T>(response: ApiResponse<T> | ApiError): response is ApiResponse<T> {
    return response.success === true;
  }

  /**
   * Check if response is an error
   */
  static isError<T>(response: ApiResponse<T> | ApiError): response is ApiError {
    return response.success === false;
  }

  /**
   * Get error message from response
   */
  static getErrorMessage(response: ApiError): string {
    return response.error.message;
  }

  /**
   * Get error code from response
   */
  static getErrorCode(response: ApiError): string {
    return response.error.code;
  }

  /**
   * Get error details from response
   */
  static getErrorDetails(response: ApiError): any[] | undefined {
    return response.error.details;
  }

  /**
   * Get error hint from response
   */
  static getErrorHint(response: ApiError): string | undefined {
    return response.error.hint;
  }

  /**
   * Transform response data
   */
  static transform<T, U>(
    response: ApiResponse<T>,
    transformer: (data: T) => U
  ): ApiResponse<U> {
    return {
      ...response,
      data: transformer(response.data),
    };
  }

  /**
   * Generate unique trace ID for request tracking
   */
  private static generateTraceId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Format list response with metadata
   */
  static list<T>(
    items: T[],
    total: number,
    page: number = 1,
    limit: number = 10,
    message?: string
  ): ApiResponse<T[]> {
    return this.paginated(items, page, limit, total, message);
  }

  /**
   * Format single item response
   */
  static item<T>(item: T, message?: string): ApiResponse<T> {
    return this.success(item, message);
  }

  /**
   * Format creation response
   */
  static created<T>(item: T, message?: string): ApiResponse<T> {
    return this.success(item, message || 'Resource created successfully', 201);
  }

  /**
   * Format update response
   */
  static updated<T>(item: T, message?: string): ApiResponse<T> {
    return this.success(item, message || 'Resource updated successfully');
  }

  /**
   * Format deletion response
   */
  static deleted(message?: string): ApiResponse<null> {
    return this.success(null, message || 'Resource deleted successfully');
  }

  /**
   * Format no content response
   */
  static noContent(): ApiResponse<null> {
    return this.success(null, undefined, 204);
  }
}

/**
 * Helper functions for common response patterns
 */
export const formatResponse = ResponseFormatter;

/**
 * Type guards for response checking
 */
export function isSuccessResponse<T>(
  response: ApiResponse<T> | ApiError
): response is ApiResponse<T> {
  return ResponseFormatter.isSuccess(response);
}

export function isErrorResponse<T>(
  response: ApiResponse<T> | ApiError
): response is ApiError {
  return ResponseFormatter.isError(response);
}

/**
 * Extract response data safely
 */
export function extractResponseData<T>(
  response: ApiResponse<T> | ApiError
): T | null {
  if (isSuccessResponse(response)) {
    return response.data;
  }
  return null;
}

/**
 * Extract error message safely
 */
export function extractErrorMessage(
  response: ApiResponse<any> | ApiError
): string | null {
  if (isErrorResponse(response)) {
    return ResponseFormatter.getErrorMessage(response);
  }
  return null;
}
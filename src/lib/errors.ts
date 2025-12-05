/**
 * Comprehensive error handling utilities
 */

export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public statusCode: number = 500,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const ErrorCodes = {
  // Authentication errors
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  USER_ALREADY_EXISTS: 'USER_ALREADY_EXISTS',
  UNAUTHORIZED: 'UNAUTHORIZED',
  SESSION_EXPIRED: 'SESSION_EXPIRED',

  // Validation errors
  INVALID_INPUT: 'INVALID_INPUT',
  MISSING_REQUIRED_FIELD: 'MISSING_REQUIRED_FIELD',
  INVALID_EMAIL: 'INVALID_EMAIL',
  PASSWORD_TOO_WEAK: 'PASSWORD_TOO_WEAK',

  // Subscription errors
  SUBSCRIPTION_NOT_FOUND: 'SUBSCRIPTION_NOT_FOUND',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  INSUFFICIENT_QUOTA: 'INSUFFICIENT_QUOTA',
  PLAN_UPGRADE_REQUIRED: 'PLAN_UPGRADE_REQUIRED',

  // Localization errors
  LOCALIZATION_FAILED: 'LOCALIZATION_FAILED',
  INVALID_LANGUAGE: 'INVALID_LANGUAGE',
  CONTENT_TOO_LONG: 'CONTENT_TOO_LONG',
  UNSUPPORTED_CONTENT_TYPE: 'UNSUPPORTED_CONTENT_TYPE',

  // API errors
  API_ERROR: 'API_ERROR',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  EXTERNAL_API_ERROR: 'EXTERNAL_API_ERROR',

  // Database errors
  DATABASE_ERROR: 'DATABASE_ERROR',
  QUERY_FAILED: 'QUERY_FAILED',

  // General errors
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  FORBIDDEN: 'FORBIDDEN',
};

export const ErrorMessages: Record<string, string> = {
  [ErrorCodes.INVALID_CREDENTIALS]: 'Invalid email or password',
  [ErrorCodes.USER_NOT_FOUND]: 'User not found',
  [ErrorCodes.USER_ALREADY_EXISTS]: 'User with this email already exists',
  [ErrorCodes.UNAUTHORIZED]: 'You are not authorized to perform this action',
  [ErrorCodes.SESSION_EXPIRED]: 'Your session has expired. Please log in again',

  [ErrorCodes.INVALID_INPUT]: 'Invalid input provided',
  [ErrorCodes.MISSING_REQUIRED_FIELD]: 'Missing required field',
  [ErrorCodes.INVALID_EMAIL]: 'Invalid email address',
  [ErrorCodes.PASSWORD_TOO_WEAK]: 'Password must be at least 8 characters',

  [ErrorCodes.SUBSCRIPTION_NOT_FOUND]: 'Subscription not found',
  [ErrorCodes.PAYMENT_FAILED]: 'Payment failed. Please try again',
  [ErrorCodes.INSUFFICIENT_QUOTA]: 'You have exceeded your quota for this month',
  [ErrorCodes.PLAN_UPGRADE_REQUIRED]: 'Please upgrade your plan to use this feature',

  [ErrorCodes.LOCALIZATION_FAILED]: 'Localization failed. Please try again',
  [ErrorCodes.INVALID_LANGUAGE]: 'Invalid language selected',
  [ErrorCodes.CONTENT_TOO_LONG]: 'Content exceeds maximum length',
  [ErrorCodes.UNSUPPORTED_CONTENT_TYPE]: 'Unsupported content type',

  [ErrorCodes.API_ERROR]: 'An API error occurred',
  [ErrorCodes.RATE_LIMIT_EXCEEDED]: 'Rate limit exceeded. Please try again later',
  [ErrorCodes.SERVICE_UNAVAILABLE]: 'Service temporarily unavailable',
  [ErrorCodes.EXTERNAL_API_ERROR]: 'External service error. Please try again',

  [ErrorCodes.DATABASE_ERROR]: 'Database error occurred',
  [ErrorCodes.QUERY_FAILED]: 'Database query failed',

  [ErrorCodes.INTERNAL_SERVER_ERROR]: 'Internal server error',
  [ErrorCodes.NOT_FOUND]: 'Resource not found',
  [ErrorCodes.FORBIDDEN]: 'Access forbidden',
};

/**
 * Get user-friendly error message
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return ErrorMessages[error.code] || error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
}

/**
 * Handle API errors
 */
export function handleApiError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    return new AppError(
      ErrorCodes.API_ERROR,
      error.message,
      500
    );
  }

  return new AppError(
    ErrorCodes.INTERNAL_SERVER_ERROR,
    'An unexpected error occurred',
    500
  );
}

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitize user input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Validate content length
 */
export function validateContentLength(
  content: string,
  maxLength: number = 5000
): { isValid: boolean; error?: string } {
  if (content.length === 0) {
    return { isValid: false, error: 'Content cannot be empty' };
  }

  if (content.length > maxLength) {
    return {
      isValid: false,
      error: `Content exceeds maximum length of ${maxLength} characters`,
    };
  }

  return { isValid: true };
}

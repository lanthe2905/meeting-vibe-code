/**
 * Error Codes and Messages
 * Sử dụng chung cho cả Frontend và Backend
 */

export const ERROR_CODES = {
  // Authentication errors
  AUTH_REQUIRED: "AUTH_REQUIRED",
  AUTH_INVALID: "AUTH_INVALID",
  AUTH_EXPIRED: "AUTH_EXPIRED",
  AUTH_FORBIDDEN: "AUTH_FORBIDDEN",
  
  // Validation errors
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INVALID_INPUT: "INVALID_INPUT",
  MISSING_REQUIRED_FIELD: "MISSING_REQUIRED_FIELD",
  
  // Resource errors
  NOT_FOUND: "NOT_FOUND",
  ALREADY_EXISTS: "ALREADY_EXISTS",
  RESOURCE_CONFLICT: "RESOURCE_CONFLICT",
  
  // Server errors
  INTERNAL_ERROR: "INTERNAL_ERROR",
  DATABASE_ERROR: "DATABASE_ERROR",
  EXTERNAL_SERVICE_ERROR: "EXTERNAL_SERVICE_ERROR",
  
  // Rate limiting
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  
  // Meeting specific
  MEETING_NOT_FOUND: "MEETING_NOT_FOUND",
  MEETING_FULL: "MEETING_FULL",
  MEETING_ENDED: "MEETING_ENDED",
  MEETING_ACCESS_DENIED: "MEETING_ACCESS_DENIED",
} as const;

export const ERROR_MESSAGES: Record<typeof ERROR_CODES[keyof typeof ERROR_CODES], string> = {
  AUTH_REQUIRED: "Authentication required",
  AUTH_INVALID: "Invalid authentication credentials",
  AUTH_EXPIRED: "Authentication token has expired",
  AUTH_FORBIDDEN: "You don't have permission to access this resource",
  
  VALIDATION_ERROR: "Validation error occurred",
  INVALID_INPUT: "Invalid input provided",
  MISSING_REQUIRED_FIELD: "Required field is missing",
  
  NOT_FOUND: "Resource not found",
  ALREADY_EXISTS: "Resource already exists",
  RESOURCE_CONFLICT: "Resource conflict occurred",
  
  INTERNAL_ERROR: "Internal server error",
  DATABASE_ERROR: "Database error occurred",
  EXTERNAL_SERVICE_ERROR: "External service error",
  
  RATE_LIMIT_EXCEEDED: "Rate limit exceeded. Please try again later",
  
  MEETING_NOT_FOUND: "Meeting not found",
  MEETING_FULL: "Meeting is full",
  MEETING_ENDED: "Meeting has ended",
  MEETING_ACCESS_DENIED: "Access to this meeting is denied",
} as const;


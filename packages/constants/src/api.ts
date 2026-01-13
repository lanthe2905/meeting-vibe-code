/**
 * API Endpoints Constants
 * Sử dụng chung cho cả Frontend và Backend
 */

// API Base URL - can be overridden by environment variable
export const API_BASE_URL = 
  (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_API_URL) 
    ? process.env.NEXT_PUBLIC_API_URL 
    : "https://api.example.com";

export const API_ENDPOINTS = {
  // User endpoints
  USERS: "/api/users",
  USER_BY_ID: (id: string) => `/api/users/${id}`,
  USER_PROFILE: "/api/users/profile",
  
  // Auth endpoints
  AUTH_LOGIN: "/api/auth/login",
  AUTH_LOGOUT: "/api/auth/logout",
  AUTH_REFRESH: "/api/auth/refresh",
  AUTH_REGISTER: "/api/auth/register",
  
  // Meeting endpoints
  MEETINGS: "/api/meetings",
  MEETING_BY_ID: (id: string) => `/api/meetings/${id}`,
  MEETING_JOIN: (id: string) => `/api/meetings/${id}/join`,
  MEETING_LEAVE: (id: string) => `/api/meetings/${id}/leave`,
  
  // File upload
  UPLOAD: "/api/upload",
  UPLOAD_AVATAR: "/api/upload/avatar",
} as const;

/**
 * API Timeout constants
 */
export const API_TIMEOUT = {
  DEFAULT: 30000, // 30 seconds
  UPLOAD: 120000, // 2 minutes
  LONG_POLLING: 60000, // 1 minute
} as const;


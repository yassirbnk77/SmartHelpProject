import { Role } from '../enums/role.enum';

/**
 * Login request model
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Register request model
 */
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: Role;
}

/**
 * Login response model
 */
export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * User model
 */
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * User response model (for admin operations)
 */
export interface UserResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Re-export Role enum for convenience
export { Role };

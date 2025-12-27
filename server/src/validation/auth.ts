/**
 * Request validation for auth endpoints
 * 
 * This module provides validation schemas for signup and login requests.
 * Currently using simple validation; can be replaced with Zod once installed.
 */

export interface SignupRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  message?: string;
  token?: string;
  user?: {
    id: string;
    email: string;
    createdAt?: string;
  };
  error?: string;
}

// Simple validation without Zod dependency
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password: string): boolean => {
  return typeof password === 'string' && password.length >= 6;
};

// Wrapper to match Zod-like API for future migration
export const SignupSchema = {
  parse: (data: any): SignupRequest => {
    if (!data || typeof data !== 'object') {
      throw { name: 'ZodError', errors: [{ message: 'Invalid request body' }] };
    }

    const { email, password } = data;

    if (!email || !validateEmail(email)) {
      throw { name: 'ZodError', errors: [{ message: 'Invalid email format' }] };
    }

    if (!password || !validatePassword(password)) {
      throw { name: 'ZodError', errors: [{ message: 'Password must be at least 6 characters' }] };
    }

    return { email, password };
  },
};

export const LoginSchema = {
  parse: (data: any): LoginRequest => {
    if (!data || typeof data !== 'object') {
      throw { name: 'ZodError', errors: [{ message: 'Invalid request body' }] };
    }

    const { email, password } = data;

    if (!email || !validateEmail(email)) {
      throw { name: 'ZodError', errors: [{ message: 'Invalid email format' }] };
    }

    if (!password || typeof password !== 'string' || password.length === 0) {
      throw { name: 'ZodError', errors: [{ message: 'Password is required' }] };
    }

    return { email, password };
  },
};

export default { SignupSchema, LoginSchema };

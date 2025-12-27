// User type shared across server
export interface User {
  id: number | string;
  email: string;
  password: string;
  createdAt: string;
}

// JWT payload
export interface JwtPayload {
  userId: number | string;
  email: string;
  iat?: number;
  exp?: number;
}

// Request with user (after auth)
export interface AuthenticatedRequest {
  user?: JwtPayload;
}

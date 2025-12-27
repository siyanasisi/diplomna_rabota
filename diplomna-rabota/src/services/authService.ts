const API_URL = 'http://localhost:5000/auth';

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

/**
 * Sign up a new user
 * @param email User email
 * @param password User password (will be hashed on server)
 * @returns Auth response with user data and token
 * @throws Error if signup fails (network error or validation error)
 */
export async function signup(email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

/**
 * Log in an existing user
 * @param email User email
 * @param password User password
 * @returns Auth response with JWT token
 * @throws Error if login fails (network error or invalid credentials)
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

/**
 * Store JWT token in localStorage
 */
export function setToken(token: string): void {
  localStorage.setItem('authToken', token);
}

/**
 * Retrieve JWT token from localStorage
 */
export function getToken(): string | null {
  return localStorage.getItem('authToken');
}

/**
 * Clear JWT token from localStorage
 */
export function clearToken(): void {
  localStorage.removeItem('authToken');
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!getToken();
}

export default { signup, login, setToken, getToken, clearToken, isAuthenticated };

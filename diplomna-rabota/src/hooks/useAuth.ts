import { useState, useCallback } from 'react';
import { signup as apiSignup, login as apiLogin, setToken, clearToken, isAuthenticated } from '../services/authService';

export interface AuthState {
  isAuthenticated: boolean;
  email: string | null;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: isAuthenticated(),
    email: null,
    loading: false,
    error: null,
  });

  const signup = useCallback(async (email: string, password: string) => {
    setAuthState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const result = await apiSignup(email, password);
      if ((result as any)?.error) {
        setAuthState((prev) => ({
          ...prev,
          loading: false,
          error: (result as any).error || 'Signup failed',
        }));
        return result;
      }

      if ((result as any)?.token) {
        setToken((result as any).token);
      }

      setAuthState((prev) => ({
        ...prev,
        isAuthenticated: true,
        email,
        loading: false,
      }));
      return result;
    } catch (err: any) {
      const errorMsg = err?.error || err?.message || 'Network error';
      setAuthState((prev) => ({ ...prev, loading: false, error: errorMsg }));
      throw err;
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setAuthState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const result = await apiLogin(email, password);
      if ((result as any)?.error) {
        setAuthState((prev) => ({
          ...prev,
          loading: false,
          error: (result as any).error || 'Login failed',
        }));
        return result;
      }

      if ((result as any)?.token) {
        setToken((result as any).token);
      }

      setAuthState((prev) => ({
        ...prev,
        isAuthenticated: true,
        email,
        loading: false,
      }));
      return result;
    } catch (err: any) {
      const errorMsg = err?.error || err?.message || 'Network error';
      setAuthState((prev) => ({ ...prev, loading: false, error: errorMsg }));
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setAuthState({
      isAuthenticated: false,
      email: null,
      loading: false,
      error: null,
    });
  }, []);

  const clearError = useCallback(() => {
    setAuthState((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    ...authState,
    signup,
    login,
    logout,
    clearError,
  };
}

export default useAuth;

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthState} from '@/feature/type';
import {
  loginRequest,
  logoutRequest,
  saveSession,
  loadSession,
  clearSession,
} from '@/lib/authService';

interface AuthContextValue extends AuthState {
  login: (login: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    (async () => {
      const user = await loadSession();
      if (user) {
        setState({ user, isAuthenticated: true, isLoading: false, error: null });
      } else {
        setState((s) => ({ ...s, isLoading: false }));
      }
    })();
  }, []);

  const login = useCallback(async (login: string, password: string) => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const user = await loginRequest(login, password);
      await saveSession(user);
      setState({ user, isAuthenticated: true, isLoading: false, error: null });
    } catch (e) {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: e instanceof Error ? e.message : 'Ошибка входа',
      }));
    }
  }, []);

  const logout = useCallback(async () => {
    await logoutRequest();
    await clearSession();
    setState({ user: null, isAuthenticated: false, isLoading: false, error: null });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
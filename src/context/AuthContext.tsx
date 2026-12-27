import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from 'react';
import { adminApi } from '../services/adminApi';
import { getStoredToken, setStoredToken } from '../services/apiClient';
import { disconnectAdminSocket } from '../services/socketClient';

interface AdminSession {
  name: string;
  email: string;
  role: string;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  admin: AdminSession;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AUTH_KEY = 'aerocab-admin-session';
const DEFAULT_ADMIN: AdminSession = {
  name: 'Admin',
  email: 'admin@aerocab.app',
  role: 'Super Admin',
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminSession>(() => {
    if (typeof window === 'undefined') return DEFAULT_ADMIN;
    try {
      const raw = window.localStorage.getItem(AUTH_KEY);
      if (raw) return JSON.parse(raw) as AdminSession;
    } catch {
      // ignore corrupted storage
    }
    return DEFAULT_ADMIN;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(getStoredToken() && window.localStorage.getItem(AUTH_KEY));
  });

  const login = async (email: string, password: string) => {
    const res = await adminApi.login(email.trim(), password);
    setStoredToken(res.token);
    const session: AdminSession = {
      name: res.admin.name,
      email: res.admin.email,
      role: res.admin.role,
    };
    setAdmin(session);
    setIsAuthenticated(true);
    window.localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setStoredToken(null);
    disconnectAdminSocket();
    window.localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

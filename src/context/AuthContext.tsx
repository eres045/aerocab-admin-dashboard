import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from 'react';

interface AdminSession {
  name: string;
  email: string;
  role: string;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  admin: AdminSession;
  login: (email: string) => void;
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
    return Boolean(window.localStorage.getItem(AUTH_KEY));
  });

  const login = (email: string) => {
    const session: AdminSession = {
      name: 'Admin',
      email: email.trim() || DEFAULT_ADMIN.email,
      role: 'Super Admin',
    };
    setAdmin(session);
    setIsAuthenticated(true);
    window.localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  };

  const logout = () => {
    setIsAuthenticated(false);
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

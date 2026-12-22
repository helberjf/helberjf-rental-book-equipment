import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import api from "../services/axios";
import type { ApiResult, User } from "../types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signIn(nextUser: User, token: string): void;
  signOut(): void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem("rental-book-token")),
  );

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("rental-book-token");
    if (!token) return undefined;

    api.get<ApiResult<User>>("/api/auth/me")
      .then((response) => { if (active) setUser(response.data.result); })
      .catch(() => {
        localStorage.removeItem("rental-book-token");
        if (active) setUser(null);
      })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    signIn(nextUser, token) {
      localStorage.setItem("rental-book-token", token);
      setUser(nextUser);
    },
    signOut() {
      localStorage.removeItem("rental-book-token");
      setUser(null);
    },
  }), [loading, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Every route renders inside <AuthProvider> (see App.tsx).
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext) as AuthContextValue;

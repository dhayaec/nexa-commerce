"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getToken, removeToken, setToken, type AuthResponse } from "@/lib/api";

interface AuthContextType {
  user: AuthResponse["user"] | null;
  token: string | null;
  login: (data: { email: string; password: string }) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    name?: string;
  }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthResponse["user"] | null>(null);
  const [token, setTokenState] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTokenState(getToken());
  }, []);

  async function login(data: { email: string; password: string }) {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/auth/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      },
    );
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Login failed: ${text}`);
    }
    const dataRes: AuthResponse = await res.json();
    setToken(dataRes.token);
    setUser(dataRes.user);
    setTokenState(dataRes.token);
  }

  async function register(data: {
    email: string;
    password: string;
    name?: string;
  }) {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/auth/register`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      },
    );
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Registration failed: ${text}`);
    }
    const dataRes: AuthResponse = await res.json();
    setToken(dataRes.token);
    setUser(dataRes.user);
    setTokenState(dataRes.token);
  }

  function logout() {
    removeToken();
    setUser(null);
    setTokenState(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
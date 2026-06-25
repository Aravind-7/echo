import { createContext, useContext, useState } from "react";

interface User {
  name: string;
  email: string;
}

interface AuthValue {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | undefined>(undefined);

const USERS_KEY = "echo_users";
const SESSION_KEY = "echo_session";

interface StoredUser extends User {
  password: string;
}

function getStoredUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const s = localStorage.getItem(SESSION_KEY);
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });

  const login = (email: string, password: string): boolean => {
    const found = getStoredUsers().find(
      (u) => u.email === email && u.password === password
    );
    if (!found) return false;
    const u: User = { name: found.name, email: found.email };
    setUser(u);
    localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    return true;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    const users = getStoredUsers();
    if (users.some((u) => u.email === email)) return false;
    users.push({ name, email, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    const u: User = { name, email };
    setUser(u);
    localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

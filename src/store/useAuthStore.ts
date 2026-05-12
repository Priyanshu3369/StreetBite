import { create } from "zustand";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "foodie" | "vendor" | "admin";
  city?: string;
  hasVendorProfile?: boolean;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  /** Fetch the current user session from the server */
  fetchUser: () => Promise<void>;

  /** Register a new user */
  register: (data: {
    name: string;
    email: string;
    password: string;
    role: "foodie" | "vendor";
  }) => Promise<{ success: boolean; error?: string; details?: Record<string, string[]>; user?: User }>;

  /** Login an existing user */
  login: (data: {
    email: string;
    password: string;
  }) => Promise<{ success: boolean; error?: string; user?: User }>;

  /** Logout the current user */
  logout: () => Promise<void>;

  /** Set user directly (used after onboarding) */
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  fetchUser: async () => {
    try {
      set({ isLoading: true });
      const res = await fetch("/api/auth/me");
      const data = await res.json();

      if (res.ok && data.user) {
        set({ user: data.user, isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  register: async (input) => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const data = await res.json();

      if (!res.ok) {
        return { 
          success: false, 
          error: data.error || "Registration failed.",
          details: data.details
        };
      }

      set({ user: data.user, isAuthenticated: true });
      return { success: true, user: data.user };
    } catch {
      return { success: false, error: "Network error. Please try again." };
    }
  },

  login: async (input) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || "Login failed." };
      }

      set({ user: data.user, isAuthenticated: true });
      return { success: true, user: data.user };
    } catch {
      return { success: false, error: "Network error. Please try again." };
    }
  },

  logout: async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      set({ user: null, isAuthenticated: false });
    }
  },

  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },
}));

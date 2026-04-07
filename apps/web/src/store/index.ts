'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'STUDENT' | 'TUTOR' | 'PARENT' | 'SCHOOL' | 'ADMIN';
  avatar?: string;
  class?: string;
  board?: string;
  school?: string;
  xp?: number;
  level?: number;
  streak?: number;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  login: (user: User, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  loginWithDemo: (role: 'STUDENT' | 'TUTOR' | 'PARENT' | 'SCHOOL' | 'ADMIN') => void;
}

const demoUsers: Record<string, User> = {
  STUDENT: {
    id: 'demo-student-1',
    name: 'Rahul Sharma',
    email: 'student@eduvidya.com',
    phone: '+91 98765 43210',
    role: 'STUDENT',
    class: 'Class 10',
    board: 'Maharashtra SSC',
    school: 'St. Xavier\'s School, Kolhapur',
    xp: 12550,
    level: 12,
    streak: 15,
  },
  TUTOR: {
    id: 'demo-tutor-1',
    name: 'Prof. Rajesh Sharma',
    email: 'tutor@eduvidya.com',
    phone: '+91 98765 43211',
    role: 'TUTOR',
    xp: 45000,
    level: 25,
    streak: 45,
  },
  PARENT: {
    id: 'demo-parent-1',
    name: 'Mrs. Sunita Sharma',
    email: 'parent@eduvidya.com',
    phone: '+91 98765 43212',
    role: 'PARENT',
  },
  SCHOOL: {
    id: 'demo-school-1',
    name: 'St. Xavier\'s School',
    email: 'admin@stxaviers.edu',
    phone: '+91 98765 43213',
    role: 'SCHOOL',
  },
  ADMIN: {
    id: 'demo-admin-1',
    name: 'Admin User',
    email: 'admin@eduvidya.com',
    phone: '+91 98765 43214',
    role: 'ADMIN',
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,

      setUser: (user) => set({ user, isAuthenticated: !!user }),

      setTokens: (accessToken, refreshToken) => set({ accessToken, refreshToken }),

      login: (user, accessToken, refreshToken) => set({
        user,
        accessToken,
        refreshToken,
        isAuthenticated: true,
        isLoading: false,
      }),

      logout: () => set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        isLoading: false,
      }),

      setLoading: (isLoading) => set({ isLoading }),

      loginWithDemo: (role) => {
        const user = demoUsers[role];
        const token = `demo-${role.toLowerCase()}-${Date.now()}`;
        set({
          user,
          accessToken: token,
          refreshToken: token,
          isAuthenticated: true,
          isLoading: false,
        });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

interface LanguageState {
  language: 'mr' | 'hi' | 'en';
  setLanguage: (lang: 'mr' | 'hi' | 'en') => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'mr',
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'language-storage',
    }
  )
);

interface UIState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { isAuthenticated, setLoading, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (token && !isAuthenticated) {
          setLoading(false);
        } else {
          setLoading(false);
        }
      } catch {
        logout();
        router.push('/auth/login');
      }
    };

    checkAuth();
  }, [isAuthenticated, logout, router, setLoading]);

  return <>{children}</>;
}

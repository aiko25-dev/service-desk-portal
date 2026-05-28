'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { RoleName } from '@/lib/types';
import { clearTokens, decodeJwtPayload, getAccessToken, getRefreshToken, setTokens } from '@/lib/auth/tokenStorage';
import { login as apiLogin, logout as apiLogout } from '@/lib/api/auth';

type JwtPayload = { sub: string; email: string; role: RoleName; exp: number };

export function useAuth() {
  const router = useRouter();
  const pathname = usePathname();
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    setAccessToken(getAccessToken());
  }, []);

  const payload = useMemo(() => {
    if (!accessToken) return null;
    return decodeJwtPayload<JwtPayload>(accessToken);
  }, [accessToken]);

  const isAuthed = Boolean(payload?.sub);

  useEffect(() => {
    if (!isAuthed && pathname !== '/login') {
      router.replace('/login');
    }
  }, [isAuthed, pathname, router]);

  const login = async (email: string, password: string) => {
    const tokens = await apiLogin(email, password);
    setTokens(tokens);
    setAccessToken(tokens.accessToken);
    router.replace('/');
  };

  const logout = async () => {
    const rt = getRefreshToken();
    try {
      if (rt) await apiLogout(rt);
    } finally {
      clearTokens();
      setAccessToken(null);
      router.replace('/login');
    }
  };

  return {
    isAuthed,
    user: payload ? { id: payload.sub, email: payload.email, role: payload.role } : null,
    login,
    logout
  };
}


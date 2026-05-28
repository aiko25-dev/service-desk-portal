import { clearTokens, getAccessToken, getRefreshToken, setTokens } from '@/lib/auth/tokenStorage';

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const accessToken = getAccessToken();
  const res = await fetch(path, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(init?.headers || {})
    },
    cache: 'no-store'
  });

  if (res.status === 401) {
    // try refresh once
    const refreshToken = getRefreshToken();
    if (refreshToken) {
      const refreshed = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken })
      });
      if (refreshed.ok) {
        const tokens = (await refreshed.json()) as { accessToken: string; refreshToken: string };
        setTokens(tokens);

        const retry = await fetch(path, {
          ...init,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${tokens.accessToken}`,
            ...(init?.headers || {})
          },
          cache: 'no-store'
        });
        if (retry.ok) return (await retry.json()) as T;
      }
    }
    clearTokens();
  }

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

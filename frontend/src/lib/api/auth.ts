import { fetchJson } from './client';

export type AuthTokens = { accessToken: string; refreshToken: string };

export async function login(email: string, password: string) {
  return fetchJson<AuthTokens>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export async function logout(refreshToken: string) {
  return fetchJson<{ ok: true }>('/api/auth/logout', {
    method: 'POST',
    body: JSON.stringify({ refreshToken })
  });
}


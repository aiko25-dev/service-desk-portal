import { NextRequest } from 'next/server';

function getBackendUrl(): string {
  const url = process.env.BACKEND_URL;
  if (!url) throw new Error('BACKEND_URL is not set');
  return url.replace(/\/+$/, '');
}

export async function proxyJson(req: NextRequest, backendPath: string) {
  const backendUrl = `${getBackendUrl()}${backendPath}`;
  const body = req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.text();

  const res = await fetch(backendUrl, {
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: req.headers.get('authorization') || ''
    },
    body
  });

  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: {
      'Content-Type': res.headers.get('content-type') || 'application/json'
    }
  });
}

export async function proxyBinary(req: NextRequest, backendPath: string) {
  const backendUrl = `${getBackendUrl()}${backendPath}`;
  const res = await fetch(backendUrl, {
    method: req.method,
    headers: {
      Authorization: req.headers.get('authorization') || ''
    }
  });

  return new Response(res.body, {
    status: res.status,
    headers: {
      'Content-Type': res.headers.get('content-type') || 'application/octet-stream',
      'Content-Disposition': res.headers.get('content-disposition') || 'attachment'
    }
  });
}


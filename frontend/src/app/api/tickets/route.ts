import { NextRequest } from 'next/server';
import { proxyJson } from '../_utils';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  return proxyJson(req, `/tickets?${url.searchParams.toString()}`);
}

export async function POST(req: NextRequest) {
  return proxyJson(req, '/tickets');
}


import { NextRequest } from 'next/server';
import { proxyJson } from '../../_utils';

export async function POST(req: NextRequest) {
  return proxyJson(req, '/auth/refresh');
}


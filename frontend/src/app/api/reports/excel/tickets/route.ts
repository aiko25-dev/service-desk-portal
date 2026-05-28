import { NextRequest } from 'next/server';
import { proxyBinary } from '../../../_utils';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  return proxyBinary(req, `/reports/excel/tickets?${url.searchParams.toString()}`);
}


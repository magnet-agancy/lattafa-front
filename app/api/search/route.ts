import type { NextRequest } from 'next/server';
import { after } from 'next/server';

import { searchMockCatalog } from '@/lib/mock-api';

export async function GET(request: NextRequest): Promise<Response> {
  const query = request.nextUrl.searchParams.get('q') ?? '';
  const trimmed = query.trim().slice(0, 80);

  if (trimmed.length < 2) {
    return Response.json({
      query: trimmed,
      totalProducts: 0,
      products: [],
      collections: [],
      notes: [],
      similarTo: [],
    });
  }

  const results = searchMockCatalog(trimmed);

  // Non-blocking search analytics hook (replace console.info with PostgreSQL insert later)
  after(() => {
    if (process.env.NODE_ENV === 'development') {
      console.info('[analytics:search]', {
        query: trimmed,
        resultCount: results.totalProducts,
        timestamp: new Date().toISOString(),
      });
    }
  });

  return Response.json(results, {
    headers: {
      'Cache-Control': 'public, max-age=30, stale-while-revalidate=60',
    },
  });
}

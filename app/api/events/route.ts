// app/api/events/route.ts
import type { NextRequest } from 'next/server';
import { after } from 'next/server';

interface StorefrontEventPayload {
  type:
    | 'product_view'
    | 'add_to_cart'
    | 'wishlist_toggle'
    | 'search'
    | 'scent_finder_complete';
  productSlug?: string;
  metadata?: Record<string, string | number | boolean>;
}

export async function POST(request: NextRequest): Promise<Response> {
  let payload: StorefrontEventPayload;
  try {
    payload = (await request.json()) as StorefrontEventPayload;
  } catch {
    return new Response(null, { status: 400 });
  }

  const utmCookie = request.cookies.get('lattafa_utm')?.value ?? null;

  after(() => {
    if (process.env.NODE_ENV === 'development') {
      console.info('[analytics:event]', {
        ...payload,
        utm: utmCookie,
        timestamp: new Date().toISOString(),
      });
    }
  });

  return new Response(null, { status: 204 });
}

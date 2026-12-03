import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';

interface RevalidatePayload {
  tags?: string[];
  immediate?: boolean;
}

export async function POST(request: NextRequest): Promise<Response> {
  const expectedSecret = process.env.REVALIDATE_SECRET;
  const providedSecret = request.headers.get('x-revalidate-secret');

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: RevalidatePayload;
  try {
    body = (await request.json()) as RevalidatePayload;
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const tags = Array.isArray(body.tags)
    ? body.tags.filter(
        (tag): tag is string => typeof tag === 'string' && tag.length > 0,
      )
    : [];

  if (tags.length === 0) {
    return Response.json(
      { error: 'At least one tag is required' },
      { status: 400 },
    );
  }

  const profile = body.immediate === true ? { expire: 0 } : 'max';

  for (const tag of tags) {
    revalidateTag(tag, profile);
  }

  return Response.json({ revalidated: true, tags });
}

import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const UTM_COOKIE = 'lattafa_utm';

export function proxy(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');
  const utmCampaign = searchParams.get('utm_campaign');

  const response = NextResponse.next();

  if (utmSource || utmMedium || utmCampaign) {
    const payload = JSON.stringify({
      source: utmSource ?? 'direct',
      medium: utmMedium ?? '',
      campaign: utmCampaign ?? '',
      landedAt: new Date().toISOString(),
    });

    response.cookies.set(UTM_COOKIE, payload, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|woff2)$).*)',
  ],
};
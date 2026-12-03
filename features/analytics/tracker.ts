// features/analytics/tracker.ts
'use client';

type EventType =
  | 'product_view'
  | 'add_to_cart'
  | 'wishlist_toggle'
  | 'search'
  | 'scent_finder_complete';

export function trackStorefrontEvent(
  type: EventType,
  payload?: {
    productSlug?: string;
    metadata?: Record<string, string | number | boolean>;
  },
): void {
  const body = JSON.stringify({ type, ...payload });

  if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    const blob = new Blob([body], { type: 'application/json' });
    navigator.sendBeacon('/api/events', blob);
    return;
  }

  void fetch('/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  });
}
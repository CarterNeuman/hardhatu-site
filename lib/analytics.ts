"use client";

// Fires a GA4 event if GA is actually configured on this deployment (see
// NEXT_PUBLIC_GA_MEASUREMENT_ID in .env.example) -- never throws if gtag
// isn't present, since GA is optional sitewide. Centralizes what every
// click-tracking spot on the site needs, so outbound clicks are always
// sent the same way: an action name plus content ids/categories, never
// anything that identifies the visitor (see the "Analytics" rule in
// claude/legal-and-accessibility-standards.md).
export function trackEvent(
  name: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  try {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.("event", name, params);
  } catch {
    // Never let an analytics call affect the actual click-through.
  }
}

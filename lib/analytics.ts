"use client";

// Fires a GA4 event if GA is actually configured on this deployment (see
// NEXT_PUBLIC_GA_MEASUREMENT_ID in .env.example), AND logs the same
// event to our own database via POST /api/track. Both are best-effort
// and never throw -- an analytics failure must never affect the actual
// click/navigation it's attached to.
//
// Why both: GA4 is great for ad-hoc traffic exploration but its data
// retention on this project is capped at 2 months (set during the legal
// sweep). The database copy is the durable, first-party record that a
// partner/county report or a "how accurate was our state guess" check
// can actually be built from months later -- see
// claude/district-pricing-research.md and
// claude/state-location-personalization-plan.md.
//
// Params should only ever be actions, content ids/categories, and
// state/region -- never anything that identifies the visitor (see the
// "Analytics" rule in claude/legal-and-accessibility-standards.md).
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

  try {
    const body = JSON.stringify({ event: name, params });
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      // sendBeacon is the right tool specifically because most calls to
      // trackEvent happen right as the page is about to navigate away
      // (an outbound link click) -- a regular fetch can get cancelled
      // mid-flight by the navigation, sendBeacon is built to survive it.
      navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Same: never let this affect the actual click-through.
  }
}

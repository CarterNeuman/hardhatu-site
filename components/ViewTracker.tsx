"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

// Fires one view event on mount, for a page that's statically generated
// (so there's no server-side request to log against) but whose view
// count is still worth keeping durably -- state guides being the first
// case (see claude/district-pricing-research.md: "which states are
// getting read" is useful both for the county pitch and for deciding
// which state to court next). Renders nothing; drop it anywhere in a
// page's JSX.
export function ViewTracker({
  event,
  params,
}: {
  event: string;
  params?: Record<string, string | number | boolean | undefined>;
}) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    trackEvent(event, params);
    // Deliberately only on mount -- a view is "this page loaded," not
    // something that should re-fire if the params object's reference
    // changes on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

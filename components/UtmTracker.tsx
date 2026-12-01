"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

const SESSION_FLAG = "bgu_utm_logged";

// Mounted once in the root layout, so it runs on every page without
// making any page dynamic (it's a pure client effect, nothing server-
// side reads the query string). Logs a school_tag_visit event the first
// time in a browser session that a tagged link (built by
// components/SchoolLinkMaker.tsx, utm_source=<school slug>) lands a
// visitor here -- GA4 already attributes these via its own UTM parsing,
// but that's capped at 2 months' retention; this is the durable,
// queryable copy a counselor-outreach report can be built from later.
//
// sessionStorage, not localStorage: the point is "this session arrived
// via this link," not "this browser has ever arrived via this link" --
// a visitor who bookmarks the tagged link and returns later unprompted
// shouldn't keep re-attributing to the school forever.
export function UtmTracker() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    try {
      if (sessionStorage.getItem(SESSION_FLAG)) return;
    } catch {
      // Storage can be unavailable (private mode, etc.) -- just skip in
      // that case rather than risking a double-log.
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const source = params.get("utm_source");
    if (!source) return;

    trackEvent("school_tag_visit", {
      source,
      medium: params.get("utm_medium") ?? undefined,
      campaign: params.get("utm_campaign") ?? undefined,
    });

    try {
      sessionStorage.setItem(SESSION_FLAG, "1");
    } catch {
      // Non-fatal if this fails to persist.
    }
  }, []);

  return null;
}

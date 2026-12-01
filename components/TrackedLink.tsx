"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

// A plain outbound <a> that fires a GA4 click event before leaving the
// site -- the event name plus whatever content id/category params the
// caller passes, never anything that identifies the visitor. Used on
// outbound program/employer links so a partner can eventually be shown
// a real click count for their own listing (see
// claude/district-pricing-research.md and the revenue research docs
// for why this matters: "how many people did you send me" is the first
// question every one of those conversations opens with).
export function TrackedLink({
  href,
  event,
  params,
  className,
  children,
}: {
  href: string;
  event: string;
  params?: Record<string, string | number | boolean | undefined>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent(event, params)}
      className={className}
    >
      {children}
    </a>
  );
}

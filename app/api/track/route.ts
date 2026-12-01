import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { logEvent } from "@/lib/db";

// Receives every event lib/analytics.ts's trackEvent() fires (via
// sendBeacon, so this must tolerate a request with no content-type and
// must never require the caller to wait for a response). Always answers
// 204 regardless of whether logging actually succeeded -- this endpoint
// exists purely as a side effect, and the one thing worse than losing an
// analytics event is a failed analytics call breaking the page that
// fired it.
//
// Deliberately not validated against a fixed event-name enum: new event
// names get added at call sites over time (see analyticsEvents in
// lib/db/schema.ts), and this route shouldn't need a matching change
// every time. Field lengths are capped instead, so nothing absurd ends
// up in the database.
const MAX_STRING = 200;

function pickString(params: Record<string, unknown>, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = params[key];
    if (typeof value === "string" && value.trim()) return value.slice(0, MAX_STRING);
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return undefined;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const event = typeof body?.event === "string" ? body.event.slice(0, 64) : null;
    if (!event) return new NextResponse(null, { status: 204 });

    const params: Record<string, unknown> =
      body?.params && typeof body.params === "object" ? body.params : {};

    const { userId } = await auth();

    await logEvent(event, {
      contentId: pickString(params, ["program_id", "career_id", "content_id", "job_title"]),
      contentType: pickString(params, ["content_type", "program_type"]),
      category: pickString(params, ["category", "trade"]),
      state: pickString(params, ["state"]),
      source: pickString(params, ["source"]),
      userId: userId ?? undefined,
      meta: params,
    });
  } catch {
    // Malformed/odd payloads are swallowed, not surfaced -- see the
    // comment above on why this route never errors to the caller.
  }

  return new NextResponse(null, { status: 204 });
}

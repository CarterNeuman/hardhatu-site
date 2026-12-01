import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { DETECTED_STATE_COOKIE, STATE_COOKIE_MAX_AGE } from "@/lib/state-cookies";

// Next.js 16 renamed middleware.ts -> proxy.ts (same request-interception
// mechanism, just a new file name/export) -- there can only be one, so the
// state-detection geo cookie is folded into this same proxy rather than
// living in its own middleware.ts.
//
// clerkMiddleware() just attaches auth state to every request; it does NOT
// lock any page behind a login by itself. Nothing on the site requires
// signing in to view -- this exists so server code (API routes, server
// components) can read "is someone signed in" via auth() from
// "@clerk/nextjs/server". Page-level login walls, if any are ever added, go
// through auth.protect() in that specific route, not here.
//
// The geo-cookie part: reads Vercel's edge geo headers (free, no
// third-party call) and stores a soft guess at the visitor's state in
// bgu_state_detected. Pages read it in the browser (lib/my-state.ts) and
// only use it to suggest a state guide; a state the visitor picks
// (bgu_state_chosen) always wins. The cookie is only written when it's
// missing or the guess changed, so most responses carry no Set-Cookie.
//
// Local testing: Vercel's headers don't exist in `next dev`, so outside
// production ?geo=TX fakes a detected state (and ?geo=clear removes it).
const US_STATE = /^[A-Z]{2}$/;

export default clerkMiddleware((_auth, request) => {
  const response = NextResponse.next();
  const current = request.cookies.get(DETECTED_STATE_COOKIE)?.value;

  let guess: string | null = null;
  if (process.env.NODE_ENV !== "production") {
    const fake = request.nextUrl.searchParams.get("geo")?.toUpperCase();
    if (fake === "CLEAR") {
      response.cookies.delete(DETECTED_STATE_COOKIE);
      return response;
    }
    if (fake && US_STATE.test(fake)) guess = fake;
  }
  if (!guess) {
    const country = request.headers.get("x-vercel-ip-country");
    const region = request.headers.get("x-vercel-ip-country-region")?.toUpperCase();
    if (country === "US" && region && US_STATE.test(region)) guess = region;
  }

  if (guess && guess !== current) {
    response.cookies.set(DETECTED_STATE_COOKIE, guess, {
      maxAge: STATE_COOKIE_MAX_AGE,
      path: "/",
      sameSite: "lax",
    });
  }
  return response;
});

export const config = {
  matcher: [
    // Skip Next's internals and static files, unless they're referenced in
    // search params (Clerk's own recommended default matcher).
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes.
    "/(api|trpc)(.*)",
  ],
};

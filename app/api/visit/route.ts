import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { recordVisit } from "@/lib/db";

// Marks "this signed-in account opened the site today" (see accountVisits
// in lib/db/schema.ts). Called by components/VisitPing.tsx via
// sendBeacon, at most once a day per browser. Anonymous requests are
// ignored. Always answers 204, like /api/track: it's a side effect, and
// must never break the page that fired it.
export async function POST() {
  try {
    const { userId } = await auth();
    if (userId) await recordVisit(userId);
  } catch {
    // Swallowed on purpose -- see above.
  }
  return new NextResponse(null, { status: 204 });
}

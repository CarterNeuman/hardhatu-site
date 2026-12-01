import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getAccountState, setAccountState } from "@/lib/db";
import { STATE_GUIDES } from "@/lib/state-guides";

// The signed-in account's chosen state (accountStates in lib/db/schema.ts).
// GET: { state } for this account, or null. POST { state }: save a pick.
// lib/my-state.ts calls POST on every pick and GET once per visit (via
// components/VisitPing.tsx) to carry a pick to a new browser. Anonymous
// requests are answered but nothing is stored. Only a published guide's
// code is accepted, so nothing else ends up in the table.
const CODES = new Set(STATE_GUIDES.map((g) => g.code));

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ state: null });
    return NextResponse.json({ state: await getAccountState(userId) });
  } catch {
    return NextResponse.json({ state: null });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) return new NextResponse(null, { status: 204 });
    const body = await request.json().catch(() => null);
    const state = typeof body?.state === "string" ? body.state.toUpperCase() : "";
    if (!CODES.has(state)) return NextResponse.json({ ok: false }, { status: 400 });
    await setAccountState(userId, state);
  } catch (err) {
    console.error("[my-state] failed to save state", err);
  }
  return new NextResponse(null, { status: 204 });
}

import { NextResponse } from "next/server";
import { STATE_GUIDES } from "@/lib/state-guides";
import { getStatePrograms } from "@/lib/state-programs";
import { assertProgramLinks } from "@/lib/program-links-check";

// Fails the build if a state guide links to a program page that doesn't exist.
assertProgramLinks();

// One state's programs for the Find a Program state filter, prebuilt at
// build time (one static JSON file per state) so the directory page stays
// light and static: the browser fetches only the state the visitor picks.
export const dynamic = "force-static";

export function generateStaticParams() {
  return STATE_GUIDES.map((g) => ({ code: g.code }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const data = getStatePrograms(code);
  if (!data) return NextResponse.json({ error: "Unknown state" }, { status: 404 });
  return NextResponse.json(data);
}

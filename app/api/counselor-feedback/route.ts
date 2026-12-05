import { NextRequest, NextResponse } from "next/server";
import { saveCounselorFeedback } from "@/lib/db";
import { STATE_GUIDES } from "@/lib/state-guides";
import { FEEDBACK_ROLES, FEEDBACK_SECTIONS, FEEDBACK_USEFULNESS } from "@/lib/counselor-feedback";

// Receives the counselor library's feedback form (components/
// CounselorFeedbackForm.tsx). Every closed-choice field is checked against
// its list, free text is capped, and a filled-in honeypot field (bots fill
// every input) is accepted silently and thrown away.
const CODES = new Set<string>(STATE_GUIDES.map((g) => g.code));
const ROLES = new Set<string>(FEEDBACK_ROLES.map((r) => r.value));
const SECTIONS = new Set<string>(FEEDBACK_SECTIONS.map((s) => s.value));
const USEFULNESS = new Set<string>(FEEDBACK_USEFULNESS.map((u) => u.value));
const MAX_TEXT = 2000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(v: unknown, max = MAX_TEXT): string | null {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false }, { status: 400 });
  if (text(body.website)) return NextResponse.json({ ok: true }); // honeypot

  const missing = text(body.missing);
  const comments = text(body.comments);
  const usefulness = typeof body.usefulness === "string" && USEFULNESS.has(body.usefulness) ? body.usefulness : null;
  if (!missing && !comments && !usefulness) {
    return NextResponse.json({ ok: false, error: "Tell us at least one thing before sending." }, { status: 400 });
  }

  const email = text(body.replyEmail, 254);
  if (email && !EMAIL.test(email)) {
    return NextResponse.json({ ok: false, error: "That email address doesn't look right." }, { status: 400 });
  }

  const state = typeof body.state === "string" ? body.state.toUpperCase() : "";
  const used = Array.isArray(body.used) ? body.used.filter((u: unknown) => typeof u === "string" && SECTIONS.has(u)).slice(0, 10) : [];

  try {
    await saveCounselorFeedback({
      role: typeof body.role === "string" && ROLES.has(body.role) ? body.role : null,
      state: CODES.has(state) ? state : null,
      used,
      usefulness,
      missing,
      comments,
      replyEmail: email,
      page: text(body.page, 100),
    });
  } catch (err) {
    console.error("[counselor-feedback] failed to save", err);
    return NextResponse.json({ ok: false, error: "Something went wrong on our end. Please email us instead." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { FEEDBACK_ROLES, FEEDBACK_SECTIONS, FEEDBACK_USEFULNESS } from "@/lib/counselor-feedback";

// The counselor library's feedback form. Posts to /api/counselor-feedback,
// which stores it for the site owner to read. No account needed. The email
// field is optional and only used to reply (see the privacy policy).

type StateOption = { code: string; name: string };

const field = "mt-1 block w-full rounded-sm border border-hairline bg-white px-3 py-2 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30";
const legend = "font-semibold text-ink";

export function CounselorFeedbackForm({ states, page }: { states: StateOption[]; page: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      role: form.get("role"),
      state: form.get("state"),
      used: form.getAll("used"),
      usefulness: form.get("usefulness"),
      missing: form.get("missing"),
      comments: form.get("comments"),
      replyEmail: form.get("replyEmail"),
      website: form.get("website"),
      page,
    };
    if (!payload.missing && !payload.comments && !payload.usefulness) {
      setStatus("error");
      setError("Tell us at least one thing before sending.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/counselor-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please email us instead.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please email us instead.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-lg border-2 border-navy bg-white p-6">
        <p className="font-display text-2xl font-bold text-ink">Thank You</p>
        <p className="mt-2 leading-relaxed text-steel">
          We read every message, and it shapes what gets built next. If you left an email, expect a reply from a real person.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-lg border border-hairline bg-white p-5 sm:p-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={legend}>Your role</span>
          <select name="role" defaultValue="" className={field}>
            <option value="">Choose one (optional)</option>
            {FEEDBACK_ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={legend}>Your state</span>
          <select name="state" defaultValue="" className={field}>
            <option value="">Choose one (optional)</option>
            {states.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className={legend}>What have you used so far?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {FEEDBACK_SECTIONS.map((s) => (
            <label key={s.value} className="flex items-center gap-2 text-sm text-ink">
              <input type="checkbox" name="used" value={s.value} className="h-4 w-4 accent-navy" />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className={legend}>How useful has the library been?</legend>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          {FEEDBACK_USEFULNESS.map((u) => (
            <label key={u.value} className="flex items-center gap-2 text-sm text-ink">
              <input type="radio" name="usefulness" value={u.value} className="h-4 w-4 accent-navy" />
              {u.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className={legend}>What&rsquo;s missing, or what would help you most?</span>
        <span className="mt-0.5 block text-sm text-steel">A handout, a lesson, your state&rsquo;s pathway names, a career we don&rsquo;t cover.</span>
        <textarea name="missing" rows={4} maxLength={2000} className={field} />
      </label>

      <label className="mt-5 block">
        <span className={legend}>Anything else?</span>
        <span className="mt-0.5 block text-sm text-steel">Something that&rsquo;s wrong, out of date or confusing.</span>
        <textarea name="comments" rows={3} maxLength={2000} className={field} />
      </label>

      <label className="mt-5 block sm:max-w-md">
        <span className={legend}>Email (optional)</span>
        <span className="mt-0.5 block text-sm text-steel">Only if you&rsquo;d like a reply. We use it for nothing else.</span>
        <input type="email" name="replyEmail" autoComplete="email" maxLength={254} className={field} />
      </label>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-steel">
        Please leave out student names or other details about students. See our{" "}
        <Link href="/privacy#feedback" className="font-semibold text-navy hover:underline">
          privacy policy
        </Link>{" "}
        for how feedback is stored.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-sm bg-ink px-5 py-2.5 text-sm font-bold text-paper hover:bg-navy disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send feedback"}
        </button>
        <span aria-live="polite" className="text-sm font-semibold text-clay">
          {status === "error" ? error : ""}
        </span>
      </div>
    </form>
  );
}

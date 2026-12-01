"use client";

import Link from "next/link";
import { useId } from "react";
import { chooseState, useMyState } from "@/lib/my-state";

// State-aware pieces of the counselor pages (/counselors and its
// printables). The counselor picks their state once and every field-guide
// link and "pay in your state" line follows it, on these pages and across
// the site, through the same saved pick the state guides use
// (lib/my-state.ts, bgu_state_chosen cookie).
//  - A state the visitor picked always wins.
//  - Otherwise the IP guess is used, only to point at that state's field
//    guide (the guess's one allowed use), and the picker says it's a guess.
//  - With neither, links fall back to the all-states index.

export type CounselorGuide = { slug: string; name: string; code: string; trades: string[] };

function useGuide(guides: CounselorGuide[]) {
  const { chosen, detected } = useMyState();
  const picked = guides.find((g) => g.code === chosen);
  const guessed = picked ? undefined : guides.find((g) => g.code === detected);
  return { guide: picked ?? guessed, picked: Boolean(picked) };
}

export function CounselorStatePicker({ guides, tone = "light" }: { guides: CounselorGuide[]; tone?: "light" | "dark" }) {
  const id = useId();
  const { guide, picked } = useGuide(guides);
  const codes = guides.map((g) => g.code);
  const dark = tone === "dark";
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${dark ? "text-paper" : "text-ink"}`}>
      <label htmlFor={id} className="text-sm font-semibold">
        Your state
      </label>
      <select
        id={id}
        value={guide?.code ?? ""}
        onChange={(e) => e.target.value && chooseState(e.target.value, codes, "counselors")}
        className="min-w-[12rem] rounded-sm border-2 border-[#1B5E3B] bg-white px-3 py-1.5 text-sm font-semibold text-ink"
      >
        <option value="" disabled>
          Choose your state
        </option>
        {guides.map((g) => (
          <option key={g.code} value={g.code}>
            {g.name}
          </option>
        ))}
      </select>
      <span className={`text-xs ${dark ? "text-paper/80" : "text-steel"}`}>
        {guide
          ? picked
            ? `Guide links and pay on this page are for ${guide.name}. We'll remember it.`
            : `Guessed from where you're browsing. Pick your state to keep it.`
          : "Pick a state and every guide link on this page points to it."}
      </span>
    </div>
  );
}

// The state's name, or a fallback phrase ("your state") until one is known.
export function MyStateName({ guides, fallback = "your state" }: { guides: CounselorGuide[]; fallback?: string }) {
  const { guide } = useGuide(guides);
  return <>{guide ? guide.name : fallback}</>;
}

// A link to the state's field guide (optionally a section of it), or to
// the all-states index when no state is known. `label` may hold "{state}",
// filled with the state's name; `fallback` is used with no state yet.
// "card" adds a description line under the label.
export function MyStateGuideLink({
  guides,
  anchor,
  className,
  label,
  fallback,
  description,
  arrow = false,
}: {
  guides: CounselorGuide[];
  anchor?: string;
  className?: string;
  label: string;
  fallback: string;
  description?: string;
  arrow?: boolean;
}) {
  const { guide } = useGuide(guides);
  const href = guide ? `/states/${guide.slug}${anchor ? `#${anchor}` : ""}` : "/states";
  const text = guide ? label.replace("{state}", guide.name) : fallback;
  if (description) {
    return (
      <Link href={href} className={className}>
        <span className="block font-semibold text-ink group-hover:text-navy group-hover:underline">{text}</span>
        <span className="mt-1 block text-sm leading-relaxed text-steel">{description}</span>
      </Link>
    );
  }
  return (
    <Link href={href} className={className}>
      {text}
      {arrow && <> &rarr;</>}
    </Link>
  );
}

// The printed web address for the state's guide (parent handout).
export function MyStateGuideAddress({ guides }: { guides: CounselorGuide[] }) {
  const { guide } = useGuide(guides);
  return <>breakgroundu.com/states{guide ? `/${guide.slug}` : ""}</>;
}

// The pathway map's guide column: each trade links into the chosen state's
// guide. A trade that state's guide doesn't cover is left out; with none
// left (or design pathways, which no guide covers) the extras show instead.
export function PathwayGuideLinks({
  guides,
  trades,
  extras,
}: {
  guides: CounselorGuide[];
  trades: { slug: string; label: string }[];
  extras: { href: string; label: string }[];
}) {
  const { guide } = useGuide(guides);
  const linkClass = "font-semibold text-navy hover:underline";

  if (trades.length && !guide) {
    return <p className="text-xs leading-snug text-steel">Choose your state above to see these trades in your state&rsquo;s guide.</p>;
  }
  const covered = guide ? trades.filter((t) => guide.trades.includes(t.slug)) : [];
  if (covered.length) {
    return (
      <ul className="space-y-1">
        {covered.map((t) => (
          <li key={t.slug}>
            <Link href={`/states/${guide!.slug}#${t.slug}`} className={linkClass}>
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div>
      <p className="text-xs leading-snug text-steel">
        {trades.length ? `Not covered in the ${guide?.name ?? "state"} guide.` : "Not covered in the trades guides."}
        {extras.length ? " Try the" : ""}
      </p>
      {extras.length > 0 && (
        <ul className="space-y-1">
          {extras.map((e) => (
            <li key={e.href}>
              <Link href={e.href} className={linkClass}>
                {e.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

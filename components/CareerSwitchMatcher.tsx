"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// "Start from what you do now" on /career-changers: pick a background,
// see the construction careers it carries over to and why. The career
// list is resolved on the server (titles, links, whether it's a starting
// role), so this only switches between prepared lists.

export type SwitchCareer = { href: string; title: string; entry: boolean };
export type SwitchBackground = { id: string; label: string; why: string; careers: SwitchCareer[] };

export function CareerSwitchMatcher({ backgrounds }: { backgrounds: SwitchBackground[] }) {
  const id = useId();
  const [pick, setPick] = useState("");
  const bg = backgrounds.find((b) => b.id === pick);

  return (
    <div className="rounded-lg border-2 border-ink bg-white p-5 sm:p-6">
      <label htmlFor={id} className="font-semibold text-ink">
        What do you do now?
      </label>
      <select
        id={id}
        value={pick}
        onChange={(e) => {
          setPick(e.target.value);
          if (e.target.value) trackEvent("career_switch_background", { content_id: e.target.value, source: "career-changers" });
        }}
        className="mt-2 block w-full max-w-md rounded-sm border-2 border-[#1B5E3B] bg-white px-3 py-2 text-sm font-semibold text-ink"
      >
        <option value="">Choose the closest match</option>
        {backgrounds.map((b) => (
          <option key={b.id} value={b.id}>
            {b.label}
          </option>
        ))}
      </select>

      <div aria-live="polite">
        {bg && (
          <div className="mt-5">
            <p className="max-w-3xl leading-relaxed text-steel">{bg.why}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {bg.careers.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="group flex h-full items-start justify-between gap-3 rounded-lg border border-hairline p-4 hover:border-navy">
                    <span className="font-semibold text-ink group-hover:text-navy group-hover:underline">{c.title}</span>
                    <span
                      className={`shrink-0 rounded-sm px-2 py-0.5 text-[11px] font-bold ${
                        c.entry ? "bg-amber-soft text-ink" : "border border-hairline text-steel"
                      }`}
                    >
                      {c.entry ? "Start here" : "A step up"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-steel">
              &ldquo;Start here&rdquo; roles take people with no construction experience. &ldquo;A step up&rdquo; roles usually come after a
              year or two in the industry, sooner if your current work carries over.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

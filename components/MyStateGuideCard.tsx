"use client";

import Link from "next/link";
import { useMyState } from "@/lib/my-state";

// Top of /states: the visitor's own guide, first.
//  - A state they picked: "Your state".
//  - Otherwise the IP guess, worded as a guess, with a nudge to pick
//    below if it's wrong.
// Renders nothing until the browser has read the cookies (pages stay
// static), and nothing at all when there's no state to suggest.

export function MyStateGuideCard({ guides }: { guides: { slug: string; name: string; code: string }[] }) {
  const { chosen, detected } = useMyState();
  const picked = guides.find((g) => g.code === chosen);
  const guessed = picked ? undefined : guides.find((g) => g.code === detected);
  const g = picked ?? guessed;
  if (!g) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-2 border-navy/30 bg-white px-5 py-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
          {picked ? "Your state" : "Based on where you're browsing from"}
        </p>
        <p className="mt-0.5 font-display text-2xl font-bold text-ink">{g.name}</p>
        {guessed && <p className="text-xs text-steel">Not right? Pick your state below and we&rsquo;ll remember it.</p>}
      </div>
      <Link href={`/states/${g.slug}`} className="rounded-sm bg-navy px-4 py-2 text-sm font-bold text-paper hover:bg-ink">
        Open the {g.name} guide &rarr;
      </Link>
    </div>
  );
}

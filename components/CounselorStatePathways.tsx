"use client";

import Link from "next/link";
import { useMyState } from "@/lib/my-state";
import type { CounselorGuide } from "@/components/CounselorStateTools";

// "Your state's pathway guide" card for the counselor library: links the
// chosen (or guessed) state's pathway page when it's built, otherwise says
// it's coming soon and points to that state's field guide meanwhile.
export function MyStatePathwaysCard({ guides, live }: { guides: CounselorGuide[]; live: string[] }) {
  const { chosen, detected } = useMyState();
  const g = guides.find((x) => x.code === chosen) ?? guides.find((x) => x.code === detected);

  if (!g) {
    return (
      <div className="rounded-lg border border-hairline bg-white p-5">
        <p className="font-semibold text-ink">Your state&rsquo;s pathway guide</p>
        <p className="mt-1 text-sm leading-relaxed text-steel">Pick your state above to see whether its pathway guide is ready.</p>
      </div>
    );
  }

  if (live.includes(g.slug)) {
    return (
      <Link
        href={`/states/${g.slug}/pathways`}
        className="group flex flex-col gap-1 rounded-lg border-2 border-[#1B5E3B] bg-white p-5 hover:bg-[#1B5E3B]/5 sm:flex-row sm:items-center sm:justify-between"
      >
        <span>
          <span className="block font-display text-xl font-bold text-ink">{g.name} pathways and how to pay</span>
          <span className="block text-sm text-steel">
            Every construction pathway in {g.name}, what it counts toward, where it leads, and the grants, free training and scholarships
            after it.
          </span>
        </span>
        <span className="shrink-0 font-semibold text-navy group-hover:underline">Open &rarr;</span>
      </Link>
    );
  }

  return (
    <div className="flex flex-col gap-1 rounded-lg border border-dashed border-steel/50 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
      <span>
        <span className="block font-display text-xl font-bold text-ink">
          {g.name} pathway guide <span className="ml-1 align-middle text-xs font-semibold uppercase tracking-wide text-steel">Coming soon</span>
        </span>
        <span className="block text-sm text-steel">
          Until it&rsquo;s ready, the {g.name} field guide covers pay, licensing, high school options and free training.
        </span>
      </span>
      <Link href={`/states/${g.slug}#high-school`} className="shrink-0 font-semibold text-navy hover:underline">
        {g.name} field guide &rarr;
      </Link>
    </div>
  );
}

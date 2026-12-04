import type { Metadata } from "next";
import Link from "next/link";
import { STATE_GUIDES } from "@/lib/state-guides";
import { StateGuidePicker } from "@/components/StateGuidePicker";
import { MyStateGuideCard } from "@/components/MyStateGuideCard";

export const metadata: Metadata = {
  title: "Construction Careers by State",
  description:
    "Field guides to the construction trades in all 50 states: local pay, licensing rules, apprenticeships, free training and high school pathways, sourced and dated.",
};

// /states: index of the state field guides. All 50 are live; every guide
// listed here has a real, researched page.
export default function StatesIndexPage() {
  const guides = [...STATE_GUIDES].sort((a, b) => a.name.localeCompare(b.name));
  const tradeCount = guides[0]?.trades.length ?? 25;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wide text-amber">
        <span aria-hidden="true" className="h-px w-5 bg-amber" />
        Resources · By state
      </p>
      <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">Construction Careers, State by State</h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-steel">
        Licensing, pay and the ways in change at the state line. Every guide covers the same {tradeCount} trades, is
        researched from that state&rsquo;s own licensing boards, schools and workforce agencies, and is dated, so
        counselors, teachers and families can trust what they hand out.
      </p>

      <MyStateGuideCard guides={guides.map((g) => ({ slug: g.slug, name: g.name, code: g.code }))} />

      <div className="mt-6">
        <StateGuidePicker
          options={guides.map((g) => ({ slug: g.slug, name: g.name, code: g.code }))}
          label="Jump to your state"
          tone="light"
          source="states-index"
        />
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/states/${g.slug}`}
              className="group flex h-full items-center justify-between gap-2 rounded-md border-2 border-[#1B5E3B] bg-white px-4 py-3 transition-colors hover:bg-[#1B5E3B]/5"
            >
              <span className="font-display text-lg font-bold leading-tight text-ink">{g.name}</span>
              <span aria-hidden="true" className="text-sm font-bold text-[#1B5E3B] group-hover:underline">
                &rarr;
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm leading-relaxed text-steel">
        Ready for next steps? Build a free{" "}
        <Link href="/action-plan" className="font-semibold text-navy hover:underline">
          Action Plan
        </Link>
        ; tell it where you live and it pulls in your state&rsquo;s guide. Comparing college and the trades? The{" "}
        <Link href="/student-loan-roi" className="font-semibold text-navy hover:underline">
          College vs. Trades page
        </Link>{" "}
        puts trade pay in every state next to the cost of a degree. Counselors and teachers: see{" "}
        <Link href="/counselors" className="font-semibold text-navy hover:underline">
          classroom-ready tools
        </Link>
        .
      </p>
    </div>
  );
}

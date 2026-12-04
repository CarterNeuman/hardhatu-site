"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { GA_FILTERS, type PathwayFilter, type NextStep } from "@/lib/states/georgia-pathways";

export type PathwayCard = {
  id: string;
  name: string;
  courses: string[];
  credit?: string;
  highDemand?: string;
  careers: { label: string; href: string }[];
  next: NextStep[];
  filters: PathwayFilter[];
  note?: string;
};

// The filterable pathway cards on /states/georgia/pathways. Filtering is
// screen-only; print shows every pathway.
export function GeorgiaPathwayFinder({ pathways }: { pathways: PathwayCard[] }) {
  const [filter, setFilter] = useState<PathwayFilter | "all">("all");
  const shown = filter === "all" ? pathways : pathways.filter((p) => p.filters.includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter pathways" className="flex flex-wrap gap-2 print:hidden">
        {GA_FILTERS.map((f) => {
          const on = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setFilter(f.id);
                trackEvent("ga_pathways_filter", { filter: f.id });
              }}
              className={`min-h-[44px] rounded-sm border px-3.5 py-2 text-sm font-semibold ${
                on ? "border-[#1B5E3B] bg-[#1B5E3B] text-white" : "border-[#1B5E3B]/40 bg-white text-[#1B5E3B] hover:border-[#1B5E3B]"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-steel print:hidden">
        Showing {shown.length} of {pathways.length} pathways.
      </p>

      <ul className="mt-4 grid gap-4 md:grid-cols-2 print:hidden">
        {shown.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </ul>
      <ul className="hidden gap-3 print:grid print:grid-cols-2">
        {pathways.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </ul>
    </div>
  );
}

function Card({ p }: { p: PathwayCard }) {
  return (
    <li id={p.id} className="relative flex scroll-mt-24 flex-col gap-3 border border-hairline bg-white p-5 print:break-inside-avoid">
      <span aria-hidden="true" className="absolute left-0 top-5 h-6 w-1 bg-[#F2C200]" />
      <div>
        <h3 className="font-display text-2xl font-bold leading-tight text-ink">{p.name}</h3>
        {p.note && <p className="mt-0.5 text-xs text-steel">{p.note}</p>}
      </div>
      <ol className="list-decimal space-y-0.5 pl-5 text-sm text-ink marker:font-semibold marker:text-[#1B5E3B]">
        {p.courses.map((c, i) => (
          <li key={c} className={i === 2 ? "font-semibold" : undefined}>
            {c}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-1.5">
        {p.credit && <Tag>{p.credit}</Tag>}
        {p.highDemand && <Tag>High demand in Georgia</Tag>}
      </div>
      <dl className="space-y-2 text-sm">
        {p.highDemand && (
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-steel">On the 2026 High Demand list</dt>
            <dd className="text-ink">{p.highDemand}</dd>
          </div>
        )}
        {p.careers.length > 0 && (
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-steel">Careers to explore</dt>
            <dd className="flex flex-wrap gap-x-3">
              {p.careers.map((c) => (
                <Link key={c.href} href={c.href} className="font-semibold text-navy hover:underline">
                  {c.label}
                </Link>
              ))}
            </dd>
          </div>
        )}
        <div className="border-t border-hairline pt-2">
          <dt className="text-xs font-semibold uppercase tracking-wide text-steel">After high school</dt>
          <dd>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-ink">
              {p.next.map((n) => (
                <li key={n.label}>
                  {n.href ? (
                    <a href={n.href} target="_blank" rel="noopener noreferrer" className="text-navy hover:underline">
                      {n.label}
                    </a>
                  ) : (
                    n.label
                  )}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </li>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-sm bg-amber-soft px-2 py-0.5 text-xs font-semibold text-ink">{children}</span>;
}

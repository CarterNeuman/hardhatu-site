"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { urlFor, stripWikiLinks } from "@/lib/content-client";
import { ProgramTypeBadge } from "@/components/ProgramTypeBadge";
import { TrackedLink } from "@/components/TrackedLink";
import { chooseState, useMyState } from "@/lib/my-state";
import type { Program } from "@/lib/types";
import type { NationalBranch, StatePrograms, StateProgramKind, StateProgramListing } from "@/lib/state-programs";

// State filter (Dec 2026): with a state picked (the visitor's saved state
// by default, or the IP guess), the directory adds that state's own
// programs from its field guide as listings, and each national program
// shows its local branch there. One small JSON file per state is fetched
// from /api/state-programs/<code>, prebuilt at build time.
export type DirectoryState = { code: string; name: string; slug: string };

const KIND_LABEL: Record<StateProgramKind, string> = {
  union: "Union apprenticeship",
  "open-shop": "Non-union apprenticeship",
  college: "Technical or community college",
  "free-training": "Free training",
  "high-school": "High school program",
};

const KIND_FILTERS: { id: string; label: string; kinds: StateProgramKind[] }[] = [
  { id: "all", label: "All", kinds: [] },
  { id: "free", label: "Free training", kinds: ["free-training"] },
  { id: "apprenticeship", label: "Apprenticeships", kinds: ["union", "open-shop"] },
  { id: "college", label: "Colleges", kinds: ["college", "high-school"] },
];

// Display order for the type-grouped sections below. A programType not
// listed here (there will be more as the directory grows) still shows,
// just sorted after these -- same "known order first, everything else
// still visible" convention as CAREER_CATEGORY_ORDER/CONCEPT_CATEGORY_ORDER
// in lib/types.ts, just kept local here since programType is free text,
// not a fixed enum, and nothing else needs this grouping yet.
const PROGRAM_TYPE_ORDER = [
  "Registered Apprenticeship",
  "Union Program",
  "Pre-Apprenticeship",
  "Student Program",
  "Trade School",
  "Certificate Program",
  "Online Course",
  "Licensure Pathway",
];

// A Program enriched, server-side, with the career categories it links
// to (derived from careerIds -> each career's own category field, since
// Program has no native category of its own). Carried down so the search
// box below can match "insurance" or "estimating" against a program even
// when neither word appears in its title, org, or tagline.
export type SearchableProgram = Program & { categories: string[] };

function groupByType(programs: SearchableProgram[]): { type: string; items: SearchableProgram[] }[] {
  const groups = new Map<string, SearchableProgram[]>();
  for (const program of programs) {
    const list = groups.get(program.programType) ?? [];
    list.push(program);
    groups.set(program.programType, list);
  }
  return Array.from(groups.entries())
    .map(([type, items]) => ({ type, items }))
    .sort((a, b) => {
      const ai = PROGRAM_TYPE_ORDER.indexOf(a.type);
      const bi = PROGRAM_TYPE_ORDER.indexOf(b.type);
      if (ai === -1 && bi === -1) return a.type.localeCompare(b.type);
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
}

function matches(program: SearchableProgram, query: string): boolean {
  if (!query) return true;
  const haystack = [
    program.title,
    program.organization,
    program.tagline,
    program.programType,
    program.location,
    ...program.categories,
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

// A single program listing card. Richer than the generic ContentCard used
// elsewhere -- programs carry enough directory-specific metadata (type,
// org, location, cost, duration) that a plain title+description card
// undersells how different these are from one another. Kept local to this
// directory rather than folded into ContentCard, since no other listing
// page needs a programType badge or a cost/duration row.
function ProgramCard({ program, branches, stateName }: { program: SearchableProgram; branches?: NationalBranch[]; stateName?: string }) {
  const named = branches?.filter((b) => !b.generic) ?? [];
  return (
    <Link
      href={urlFor(program)}
      className="group flex flex-col gap-3 border border-hairline bg-white/40 p-4 transition-colors hover:border-navy hover:bg-white/70"
    >
      <div className="flex items-start justify-between gap-2">
        <ProgramTypeBadge programType={program.programType} />
        <span className="text-right text-[12px] font-semibold uppercase tracking-wide text-steel">
          {program.location}
        </span>
      </div>

      <div>
        <h3 className="break-words font-display text-xl font-semibold leading-snug text-ink group-hover:text-navy">
          {program.title}
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-clay">{program.organization}</p>
      </div>

      <p className="line-clamp-3 text-sm leading-snug text-steel">{stripWikiLinks(program.tagline)}</p>

      {branches && branches.length > 0 && stateName && (
        <p className="border-l-2 border-[#1B5E3B] pl-2 text-xs leading-snug text-ink">
          <span className="font-semibold text-[#1B5E3B]">In {stateName}:</span>{" "}
          {named.length > 0
            ? named
                .slice(0, 2)
                .map((b) => `${b.name} (${b.where})`)
                .join("; ") + (named.length > 2 ? ` and ${named.length - 2} more` : "")
            : "local offices; see the program page for how to find yours."}
        </p>
      )}

      {(program.costNote || program.durationNote) && (
        <ul className="mt-auto flex flex-col gap-1 border-t border-hairline pt-3 text-xs text-steel">
          {program.durationNote && (
            <li className="flex gap-1.5">
              <span className="font-semibold uppercase tracking-wide text-ink">Duration</span>
              {program.durationNote}
            </li>
          )}
          {program.costNote && (
            <li className="flex gap-1.5">
              <span className="font-semibold uppercase tracking-wide text-ink">Cost</span>
              {program.costNote}
            </li>
          )}
        </ul>
      )}

      <span className="mt-1 text-sm font-semibold text-navy">View program &rarr;</span>
    </Link>
  );
}

function matchesListing(l: StateProgramListing, query: string): boolean {
  if (!query) return true;
  const haystack = [l.name, l.where, l.detail, KIND_LABEL[l.kind], ...l.trades.map((t) => t.name)].join(" ").toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function StateListingCard({ l, state }: { l: StateProgramListing; state: DirectoryState }) {
  return (
    <div className="flex flex-col gap-2.5 border border-hairline bg-white/40 p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-sm bg-[#1B5E3B]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1B5E3B]">
          {KIND_LABEL[l.kind]}
        </span>
        <span className="text-right text-[12px] font-semibold uppercase tracking-wide text-steel">{state.name}</span>
      </div>
      <div>
        <h3 className="break-words font-display text-lg font-semibold leading-snug text-ink">
          <Link href={`/states/${state.slug}#${l.trades[0].slug}`} className="hover:text-navy hover:underline">
            {l.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-clay">{l.where}</p>
      </div>
      <p className="text-sm leading-snug text-steel">{l.detail}</p>
      <p className="text-xs text-steel">
        <span className="font-semibold uppercase tracking-wide text-ink">For</span>{" "}
        {l.trades.map((t, i) => (
          <span key={t.slug}>
            {i > 0 && ", "}
            <Link href={`/states/${state.slug}#${t.slug}`} className="text-navy hover:underline">
              {t.name}
            </Link>
          </span>
        ))}
      </p>
      {l.url && (
        <TrackedLink
          href={l.url}
          event="program_click"
          params={{ content_id: l.name, content_type: KIND_LABEL[l.kind], state: state.code, source: "programs-state" }}
          className="mt-auto text-sm font-semibold text-navy hover:underline"
        >
          Visit their site &rarr;
        </TrackedLink>
      )}
      <Link href={`/states/${state.slug}#${l.trades[0].slug}`} className={`text-sm font-semibold text-[#1B5E3B] hover:underline ${l.url ? "" : "mt-auto"}`}>
        More in the {state.name} guide &rarr;
      </Link>
    </div>
  );
}

export function ProgramsDirectory({ programs, states }: { programs: SearchableProgram[]; states: DirectoryState[] }) {
  const [query, setQuery] = useState("");
  const pickerId = useId();
  const { chosen, detected } = useMyState();
  const [stateCode, setStateCode] = useState<string>("");
  const [touched, setTouched] = useState(false);
  const [data, setData] = useState<StatePrograms | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [kindFilter, setKindFilter] = useState("all");

  // Default to the visitor's saved state, else the IP guess, until they
  // pick one here.
  useEffect(() => {
    if (touched) return;
    const code = chosen ?? detected ?? "";
    if (code && states.some((s) => s.code === code)) setStateCode(code);
  }, [chosen, detected, states, touched]);

  useEffect(() => {
    if (!stateCode) {
      setData(null);
      return;
    }
    let cancelled = false;
    setLoadError(false);
    fetch(`/api/state-programs/${stateCode}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: StatePrograms) => {
        if (!cancelled) setData(d);
      })
      .catch(() => {
        if (!cancelled) {
          setData(null);
          setLoadError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [stateCode]);

  const state = states.find((s) => s.code === stateCode);
  const filtered = useMemo(() => programs.filter((p) => matches(p, query)), [programs, query]);
  const grouped = useMemo(() => groupByType(filtered), [filtered]);
  const kinds = KIND_FILTERS.find((k) => k.id === kindFilter)?.kinds ?? [];
  const localListings = useMemo(
    () =>
      data && data.code === stateCode
        ? data.local.filter((l) => (kinds.length === 0 || kinds.includes(l.kind)) && matchesListing(l, query))
        : [],
    [data, stateCode, kinds, query]
  );
  const branchesFor = (slug: string) => (data && data.code === stateCode ? data.branches.filter((b) => b.programSlug === slug) : undefined);

  return (
    <div>
      <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border border-hairline bg-white px-4 py-3">
        <label htmlFor={pickerId} className="text-sm font-semibold text-ink">
          Your state
        </label>
        <select
          id={pickerId}
          value={stateCode}
          onChange={(e) => {
            setTouched(true);
            setStateCode(e.target.value);
            if (e.target.value) chooseState(e.target.value, states.map((s) => s.code), "programs");
          }}
          className="min-w-[12rem] rounded-sm border-2 border-[#1B5E3B] bg-white px-3 py-1.5 text-sm font-semibold text-ink"
        >
          <option value="">All states (national programs only)</option>
          {states.map((s) => (
            <option key={s.code} value={s.code}>
              {s.name}
            </option>
          ))}
        </select>
        <span className="text-xs text-steel">
          {state ? `Showing ${state.name} programs plus national programs, with their local offices there.` : "Pick a state to add its local programs."}
        </span>
      </div>

      <div className="relative mt-8 max-w-md">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel"
        >
          <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 14L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search programs by name, org, type, or field..."
          aria-label="Search programs"
          className="w-full border border-hairline bg-white/60 py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-steel focus:border-navy focus:outline-none"
        />
      </div>

      {state && (
        <section aria-labelledby="state-programs" className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="state-programs" className="font-display text-2xl font-bold text-ink">
              Programs in {state.name}
            </h2>
            <Link href={`/states/${state.slug}`} className="text-sm font-semibold text-[#1B5E3B] hover:underline">
              Full {state.name} field guide &rarr;
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
            {KIND_FILTERS.map((k) => (
              <button
                key={k.id}
                type="button"
                aria-pressed={kindFilter === k.id}
                onClick={() => setKindFilter(k.id)}
                className={`rounded-full border px-3 py-1 text-sm font-semibold ${
                  kindFilter === k.id ? "border-[#1B5E3B] bg-[#1B5E3B] text-paper" : "border-hairline bg-white text-ink hover:border-[#1B5E3B]"
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>
          {loadError ? (
            <p className="mt-4 text-sm text-steel">
              Couldn&rsquo;t load {state.name}&rsquo;s programs. Its{" "}
              <Link href={`/states/${state.slug}`} className="font-semibold text-navy hover:underline">
                field guide
              </Link>{" "}
              lists them too.
            </p>
          ) : !data || data.code !== stateCode ? (
            <p className="mt-4 text-sm text-steel">Loading {state.name} programs&hellip;</p>
          ) : localListings.length === 0 ? (
            <p className="mt-4 text-sm text-steel">
              No {state.name} programs match. National programs with local offices there are listed below.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {localListings.map((l) => (
                <StateListingCard key={l.name} l={l} state={state} />
              ))}
            </div>
          )}
        </section>
      )}

      {state && <h2 className="mt-12 font-display text-2xl font-bold text-ink">National Programs</h2>}

      <p className="mt-3 text-sm text-steel">
        {filtered.length === programs.length
          ? `${programs.length} program${programs.length === 1 ? "" : "s"} so far`
          : `${filtered.length} of ${programs.length} program${programs.length === 1 ? "" : "s"} match`}
      </p>

      {grouped.length === 0 ? (
        <p className="mt-8 border border-dashed border-hairline p-6 text-sm text-steel">
          No programs match &ldquo;{query}&rdquo; yet.{" "}
          <button
            type="button"
            onClick={() => setQuery("")}
            className="font-semibold text-navy hover:underline"
          >
            Clear search
          </button>
        </p>
      ) : (
        <div className="mt-8 space-y-12">
          {grouped.map((group) => (
            <section key={group.type}>
              <h2 className="font-display text-xl font-bold text-ink">{group.type}</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((program) => (
                  <ProgramCard key={program.id} program={program} branches={branchesFor(program.slug)} stateName={state?.name} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

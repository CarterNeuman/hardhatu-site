"use client";

import Link from "next/link";
import { useMyState } from "@/lib/my-state";
import { TrackedLink } from "@/components/TrackedLink";

// "Where it runs" on a national program's page: the local offices and
// training centers the state guides list for this program, by state. The
// visitor's saved (or guessed) state is pulled to the top; the rest sit in
// a collapsed list.
export type WhereItRunsRow = {
  code: string;
  name: string;
  slug: string;
  branches: { name: string; where: string; url?: string; generic: boolean }[];
};

function StateBlock({ row, programId }: { row: WhereItRunsRow; programId: string }) {
  const named = row.branches.filter((b) => !b.generic);
  return (
    <div>
      <ul className="flex flex-col gap-1.5">
        {named.length > 0 ? (
          named.map((b) => (
            <li key={b.name} className="text-sm leading-snug text-ink">
              {b.url ? (
                <TrackedLink
                  href={b.url}
                  event="program_click"
                  params={{ content_id: b.name, content_type: "local branch", program_id: programId, state: row.code, source: "program-where" }}
                  className="font-semibold text-navy hover:underline"
                >
                  {b.name}
                </TrackedLink>
              ) : (
                <span className="font-semibold">{b.name}</span>
              )}
              <span className="text-steel"> &middot; {b.where}</span>
            </li>
          ))
        ) : (
          <li className="text-sm text-steel">Runs through local offices here; the program website lists the one for your area.</li>
        )}
      </ul>
      <Link href={`/states/${row.slug}`} className="mt-1.5 inline-block text-xs font-semibold text-[#1B5E3B] hover:underline">
        {row.name} field guide &rarr;
      </Link>
    </div>
  );
}

export function ProgramWhereItRuns({ rows, programId }: { rows: WhereItRunsRow[]; programId: string }) {
  const { chosen, detected } = useMyState();
  if (rows.length === 0) return null;
  const mine = rows.find((r) => r.code === (chosen ?? detected));
  const others = rows.filter((r) => r !== mine);
  return (
    <section aria-labelledby="where-it-runs" className="mt-10 border-t border-hairline pt-6">
      <h2 id="where-it-runs" className="text-xs font-semibold uppercase tracking-wide text-steel">
        Where It Runs
      </h2>
      <p className="mt-1 text-sm text-steel">
        Listed in our field guides for {rows.length} state{rows.length === 1 ? "" : "s"}.
      </p>
      {mine && (
        <div className="mt-4 border-l-4 border-[#1B5E3B] bg-white/60 p-4">
          <p className="mb-2 font-display text-lg font-semibold text-ink">In {mine.name}</p>
          <StateBlock row={mine} programId={programId} />
        </div>
      )}
      {others.length > 0 && (
        <details className="group mt-4 border border-hairline bg-white/40">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-navy hover:underline">
            {mine ? "Other states" : "See every state"} ({others.length})
          </summary>
          <div className="grid grid-cols-1 gap-5 px-4 pb-4 sm:grid-cols-2">
            {others.map((r) => (
              <div key={r.code}>
                <p className="mb-1 text-sm font-bold text-ink">{r.name}</p>
                <StateBlock row={r} programId={programId} />
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

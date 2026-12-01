"use client";

import Link from "next/link";
import { useId } from "react";
import { chooseState, useMyState } from "@/lib/my-state";

// The "where do you live?" step on the career quiz results. Once the
// visitor picks a state it's saved (lib/my-state.ts) and the rest of the
// site follows it; here it turns into a direct link to their top match in
// that state's field guide, with the state still changeable in place.
// Only an explicit pick is used: the IP guess never fills this in.

type Guide = { slug: string; name: string; code: string };

export function QuizStatePrompt({
  guides,
  tradeSlug,
  tradeTitle,
  accent,
}: {
  guides: Guide[];
  tradeSlug: string;
  tradeTitle: string;
  accent: string;
}) {
  const id = useId();
  const { chosen } = useMyState();
  const mine = guides.find((g) => g.code === chosen);
  const codes = guides.map((g) => g.code);

  const select = (
    <select
      id={id}
      value={mine?.code ?? ""}
      onChange={(e) => e.target.value && chooseState(e.target.value, codes, "quiz-results")}
      className="rounded-sm border-2 border-hairline bg-white px-2.5 py-1.5 text-sm font-semibold text-ink focus:border-navy focus:outline-none"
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
  );

  return (
    <div className="mx-auto mt-5 max-w-[48ch] rounded-sm border border-hairline bg-white/70 px-4 py-3 text-sm text-steel">
      {mine ? (
        <>
          <Link
            href={`/states/${mine.slug}#${tradeSlug}`}
            className="block font-semibold hover:underline"
            style={{ color: accent }}
          >
            See {tradeTitle} pay, licensing and training in {mine.name} &rarr;
          </Link>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
            <label htmlFor={id}>Not in {mine.name}?</label>
            {select}
          </div>
        </>
      ) : (
        <>
          <label htmlFor={id} className="block font-semibold text-ink">
            Where do you live?
          </label>
          <p className="mt-0.5 text-xs">We&rsquo;ll show you what {tradeTitle} pays there, the license rules and real local ways in.</p>
          <div className="mt-2 flex justify-center">{select}</div>
        </>
      )}
    </div>
  );
}

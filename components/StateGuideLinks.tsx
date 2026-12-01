import Link from "next/link";
import { STATE_GUIDES } from "@/lib/state-guides";
import { StateGuidePicker, type StatePickerOption } from "@/components/StateGuidePicker";

// Cross-links from the national pages into the state field guides.
//  - On a career page (careerSlug): pick your state and land on this trade
//    in that state's guide.
//  - On a program page (programSlug): pick your state and land on the first
//    trade whose local ways in include this kind of program.
//  - On a category page like Get Hired (category): pick your state and open
//    its guide ("Field & Trades" today).
// With all 50 guides live, one picker replaces the old one-line-per-guide
// list. Renders nothing when no guide covers the career or program, so it
// can be dropped onto any page without a check.

// The categories the state guides cover. Every guide trade is a Field &
// Trades career today; widen this when a guide adds other categories.
const GUIDE_CATEGORIES = ["Field & Trades"];

const byName = (a: StatePickerOption, b: StatePickerOption) => a.name.localeCompare(b.name);

export function StateGuideLinks({
  careerSlug,
  programSlug,
  category,
}: {
  careerSlug?: string;
  programSlug?: string;
  category?: string;
}) {
  if (STATE_GUIDES.length === 0) return null;

  let body: React.ReactNode;
  let options: StatePickerOption[];

  if (category) {
    if (!GUIDE_CATEGORIES.includes(category)) return null;
    options = STATE_GUIDES.map((g) => ({ slug: g.slug, name: g.name, code: g.code }));
    body = (
      <>
        <span className="font-semibold">Looking for work near you?</span> Every state has a field guide: local pay, licensing
        rules and the real apprenticeships and free training for {STATE_GUIDES[0].trades.length} trades.
      </>
    );
  } else if (careerSlug) {
    const guides = STATE_GUIDES.filter((g) => g.trades.some((t) => t.slug === careerSlug));
    if (guides.length === 0) return null;
    options = guides.map((g) => ({ slug: g.slug, name: g.name, code: g.code, anchor: careerSlug }));
    body = (
      <>
        <span className="font-semibold">Pay, licensing and where to train change at the state line.</span> Pick your state
        to see this trade there.
      </>
    );
  } else if (programSlug) {
    const hits = STATE_GUIDES.flatMap((g) => {
      const t = g.trades.find((x) => x.training.some((o) => o.programSlug === programSlug));
      return t ? [{ slug: g.slug, name: g.name, code: g.code, anchor: t.slug }] : [];
    });
    if (hits.length === 0) return null;
    options = hits;
    body = (
      <>
        <span className="font-semibold">Where this runs near you:</span>{" "}
        {hits.length === STATE_GUIDES.length ? "every state's field guide" : `${hits.length} state field guides`} list this
        kind of program. Pick your state to see the local version.
      </>
    );
  } else {
    return null;
  }

  options.sort(byName);

  return (
    <div className="mt-8 rounded-md bg-[#1B5E3B] p-1 text-white print:hidden">
      <div className="rounded border-2 border-white/80 px-4 py-3.5">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/80">Local field guide</p>
        <p className="mt-1.5 text-sm leading-snug">{body}</p>
        <StateGuidePicker options={options} tone="dark" source={careerSlug ? "career-page" : programSlug ? "program-page" : "category-page"} />
        <p className="mt-2 text-xs text-white/80">
          <Link href="/states" className="font-semibold text-[#F2C200] hover:underline">
            See all state guides &rarr;
          </Link>
        </p>
      </div>
    </div>
  );
}

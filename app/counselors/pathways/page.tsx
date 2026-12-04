import type { Metadata } from "next";
import Link from "next/link";
import { getAllContent, urlFor } from "@/lib/content";
import { FOUNDATION_COURSE, CTE_PATHWAYS, type CounselorPathway } from "@/lib/counselor-pathways";
import { STATE_GUIDES } from "@/lib/state-guides";
import { COUNSELOR_GUIDES, STATE_PATHWAY_PAGES } from "@/lib/counselor-library";
import { CounselorLibraryHeader } from "@/components/CounselorLibrary";
import { MyStatePathwaysCard } from "@/components/CounselorStatePathways";
import {
  CounselorStatePicker,
  MyStateGuideLink,
  MyStateName,
  PathwayGuideLinks,
} from "@/components/CounselorStateTools";

export const metadata: Metadata = {
  title: "Construction Pathways for Counselors",
  description:
    "Match a student's high school construction CTE pathway to the careers, state field guide and lessons that go with it, plus state-by-state pathway guides covering graduation credit and how to pay for training.",
};

// /counselors/pathways: the pathway map (moved here from /counselors when
// it became a library) plus the state-by-state pathway guides. Georgia's is
// live; the rest show as coming soon until each is researched.

type Ref = { href: string; label: string };

// Every state guide, trimmed to what the browser needs to point a pathway's
// trades at the counselor's chosen state (just the trade slugs the map uses).
const GUIDES = COUNSELOR_GUIDES;

// A trade's display name, from the first guide that covers it.
function tradeName(slug: string) {
  for (const g of STATE_GUIDES) {
    const t = g.trades.find((x) => x.slug === slug);
    if (t) return t.name;
  }
  return null;
}

// Resolve a pathway's slugs to real pages. Anything that no longer exists is
// dropped, so the map never shows a dead link. The state-guide links are
// built in the browser (PathwayGuideLinks), for whichever state is chosen.
function resolve(p: CounselorPathway) {
  const { all } = getAllContent();
  const find = (type: string, slug: string) => all.find((n) => n.type === type && n.slug === slug);

  const careers: Ref[] = p.careers.flatMap((s) => {
    const n = find("career", s);
    return n ? [{ href: urlFor(n), label: n.title }] : [];
  });
  const guide = p.guideTrades.flatMap((s) => {
    const name = tradeName(s);
    return name ? [{ slug: s, label: name }] : [];
  });
  const lessons: Ref[] = p.lessons.flatMap((s) => {
    const n = find("lesson", s);
    return n ? [{ href: urlFor(n), label: n.title }] : [];
  });
  return { careers, guide, lessons, extras: p.extras ?? [] };
}

function LinkList({ items }: { items: Ref[] }) {
  if (items.length === 0) return <span className="text-steel">-</span>;
  return (
    <ul className="space-y-1">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} className="font-semibold text-navy hover:underline">
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Design careers aren't licensed trades, so no state guide covers them; the
// cell says so and points to the closest tool instead (PathwayGuideLinks).
function GuideCell({ guide, extras }: { guide: { slug: string; label: string }[]; extras: Ref[] }) {
  return <PathwayGuideLinks guides={GUIDES} trades={guide} extras={extras} />;
}


export default function CounselorPathwaysPage() {
  const foundation = resolve(FOUNDATION_COURSE);
  const pathways = CTE_PATHWAYS.map((p) => ({ p, r: resolve(p) }));
  const live = STATE_GUIDES.filter((g) => STATE_PATHWAY_PAGES.has(g.slug));

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <CounselorLibraryHeader
        current="/counselors/pathways"
        title="Construction pathways"
        intro="Student in Electrical I? Find their pathway and send them the pages beside it. Then see what your state counts the pathway toward, and how to pay for what comes next."
      />

      <section aria-labelledby="state-pathways-h" className="mt-8">
        <h2 id="state-pathways-h" className="font-display text-3xl font-bold text-ink">
          State pathway guides
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-steel">
          One page per state: every construction pathway its high schools offer, what each counts toward for graduation, the jobs on the
          state&rsquo;s high-demand list, and the grants, free training and scholarships after it. {live.length} of{" "}
          {STATE_GUIDES.length} states are ready; the rest are on the way.
        </p>
        <div className="mt-4">
          <MyStatePathwaysCard guides={COUNSELOR_GUIDES} live={[...STATE_PATHWAY_PAGES]} />
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {STATE_GUIDES.map((g) =>
            STATE_PATHWAY_PAGES.has(g.slug) ? (
              <li key={g.slug}>
                <Link
                  href={`/states/${g.slug}/pathways`}
                  className="flex h-full items-center justify-between gap-2 rounded-sm border-2 border-[#1B5E3B] bg-white px-3 py-2 text-sm font-semibold text-[#1B5E3B] hover:bg-[#1B5E3B] hover:text-white"
                >
                  {g.name}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ) : (
              <li key={g.slug} className="flex h-full items-center justify-between gap-2 rounded-sm border border-hairline bg-paper px-3 py-2 text-sm text-steel">
                {g.name}
                <span className="text-[0.65rem] font-semibold uppercase tracking-wide">Coming soon</span>
              </li>
            ),
          )}
        </ul>
      </section>

      <div className="mt-12 rounded-lg border border-hairline bg-white p-4 print:hidden">
        <CounselorStatePicker guides={GUIDES} />
      </div>

      {/* Pathway map */}
      <section id="pathways" aria-labelledby="pathways-h" className="mt-6 scroll-mt-24">
        <h2 id="pathways-h" className="font-display text-3xl font-bold text-ink">
          Construction CTE pathway map
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-steel">
          Student in Electrical I? Find their pathway and send them the pages beside it. These are the 11 pathways of a typical
          high school construction career cluster, and the field-guide links follow the state you pick.
        </p>

        <div className="mt-5 rounded-lg border border-hairline bg-[#FBF7EE] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-clay">Every construction pathway starts here</p>
          <p className="mt-1 font-display text-xl font-bold text-ink">{FOUNDATION_COURSE.name}</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {[...foundation.lessons, ...foundation.extras].map((i) => (
              <Link key={i.href} href={i.href} className="font-semibold text-navy hover:underline">
                {i.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Phones: one card per pathway instead of a table that scrolls sideways. */}
        <ul className="mt-5 space-y-3 md:hidden">
          {pathways.map(({ p, r }) => (
            <li key={p.name} className="rounded-lg border border-hairline bg-white p-4 text-sm">
              <p className="font-display text-xl font-bold text-ink">{p.name}</p>
              {p.note && <p className="mt-0.5 text-xs leading-snug text-steel">{p.note}</p>}
              <dl className="mt-3 space-y-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-clay">Careers</dt>
                  <dd className="mt-1"><LinkList items={r.careers} /></dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-clay"><MyStateName guides={GUIDES} fallback="State" /> guide</dt>
                  <dd className="mt-1"><GuideCell guide={r.guide} extras={r.extras} /></dd>
                </div>
                {r.lessons.length > 0 && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-clay">Start with this lesson</dt>
                    <dd className="mt-1"><LinkList items={r.lessons} /></dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-5 hidden overflow-x-auto rounded-lg border border-hairline bg-white md:block">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-ink text-paper">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Pathway</th>
                <th scope="col" className="px-4 py-3 font-semibold">Careers</th>
                <th scope="col" className="px-4 py-3 font-semibold"><MyStateName guides={GUIDES} fallback="State" /> guide</th>
                <th scope="col" className="px-4 py-3 font-semibold">Start with this lesson</th>
              </tr>
            </thead>
            <tbody>
              {pathways.map(({ p, r }) => (
                <tr key={p.name} className="border-t border-hairline align-top">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    {p.name}
                    {p.note && <span className="mt-1 block text-xs font-normal leading-snug text-steel">{p.note}</span>}
                  </th>
                  <td className="px-4 py-3">
                    <LinkList items={r.careers} />
                  </td>
                  <td className="px-4 py-3">
                    <GuideCell guide={r.guide} extras={r.extras} />
                  </td>
                  <td className="px-4 py-3">
                    <LinkList items={r.lessons} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-steel">
          Pathway names follow Georgia&rsquo;s Construction career cluster (GaDOE CTAE). Most states
          teach the same trades in their high school CTE programs, though course names vary. For the programs in your state, see the{" "}
          <MyStateGuideLink
            guides={GUIDES}
            anchor="high-school"
            className="font-semibold text-navy hover:underline"
            label="high school section of the {state} guide"
            fallback="high school section of your state's guide"
          />
          .
        </p>
      </section>

    </div>
  );
}

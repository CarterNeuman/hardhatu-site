import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStateGuide } from "@/lib/state-guides";
import { getBySlug, urlFor } from "@/lib/content";
import {
  GA_PATHWAYS,
  GA_MONEY,
  GA_PATHWAY_SOURCES,
  GA_PATHWAYS_CHECKED,
  upcomingDates,
} from "@/lib/states/georgia-pathways";
import { GeorgiaPathwayFinder, type PathwayCard } from "@/components/GeorgiaPathwayFinder";
import { PrintButton } from "@/components/PrintButton";
import { CopyPageLink } from "@/components/CopyPageLink";
import { ViewTracker } from "@/components/ViewTracker";

// /states/georgia/pathways: every construction pathway Georgia high schools
// offer, what it counts toward, where it leads, and the ways to pay for
// training after it. Georgia only for now; data in
// lib/states/georgia-pathways.ts.

export function generateStaticParams() {
  return [{ slug: "georgia" }];
}
export const dynamicParams = false;

// Rebuild daily so passed dates drop off the calendar strip on their own.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Georgia Construction Pathways: Graduation Credit, Next Steps and How to Pay",
  description:
    "Every construction CTAE pathway in Georgia high schools: the three courses, which ones count as Geometry or 4th math, which jobs are on the state's High Demand list, and the grants, free training and scholarships that cover what comes next.",
};

function formatMonth(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function GeorgiaPathwaysPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getStateGuide(slug);
  if (slug !== "georgia" || !g) notFound();

  const cards: PathwayCard[] = GA_PATHWAYS.map((p) => ({
    ...p,
    careers: p.careers.flatMap((c) => {
      const node = getBySlug("career", c);
      return node && !("comingSoon" in node && node.comingSoon) ? [{ label: node.title, href: urlFor(node) }] : [];
    }),
  }));
  const dates = upcomingDates();
  const checked = formatMonth(GA_PATHWAYS_CHECKED);
  const mathCount = GA_PATHWAYS.filter((p) => p.credit === "Counts as 4th math").length;

  return (
    <>
      <ViewTracker event="ga_pathways_view" params={{ state: "GA" }} />
      <div className="mx-auto max-w-5xl px-6 py-10">
        <nav className="mb-4 text-sm text-steel print:hidden" aria-label="Breadcrumb">
          <Link href="/states" className="hover:underline">
            By state
          </Link>{" "}
          /{" "}
          <Link href="/states/georgia" className="hover:underline">
            Georgia
          </Link>{" "}
          / <span className="text-ink">Pathways</span>
        </nav>

        <header className="relative rounded-xl bg-[#1B5E3B] p-2 text-white shadow-[0_10px_30px_rgba(27,94,59,0.25)] print:shadow-none">
          <div className="rounded-lg border-[3px] border-white px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">For counselors, CTAE teachers and families</p>
              <span className="rounded-sm bg-[#F2C200] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-ink">Checked {checked}</span>
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Georgia construction pathways: where they lead and how to pay
            </h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-white/90">
              Every construction pathway Georgia high schools offer, what it can count toward for graduation, the jobs it leads to, and the
              grants, free programs and scholarships that cover training after it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 print:hidden">
              <PrintButton label="Print this page" />
              <CopyPageLink label="Copy link for your school" />
            </div>
          </div>
        </header>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Marker value={String(GA_PATHWAYS.length)} label="Construction pathways" note="In Georgia's Construction career cluster" />
          <Marker value="Geometry" label="Carpentry credit" note="Finishing the pathway fulfills Geometry" />
          <Marker value="4th math" label={`From ${mathCount} pathways`} note="For students going on to a Georgia technical college" />
          <Marker value="$0" label="Tech college tuition" note="In construction programs, for HOPE-eligible students" />
        </dl>

        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2 print:hidden">
          {[
            ["#pathways", "Find a pathway"],
            ["#paying", "How to pay"],
            ...(dates.length > 0 ? [["#dates", "Upcoming dates"]] : []),
            ["#sources", "Sources"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-sm border border-[#1B5E3B]/40 bg-white px-3 py-1.5 text-sm font-semibold text-[#1B5E3B] hover:bg-[#1B5E3B] hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <section id="pathways" className="mt-12 scroll-mt-24">
          <h2 className="font-display text-3xl font-bold text-ink">Find a pathway</h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-steel">
            Each pathway is three courses. Most start with Industry Fundamentals and Occupational Safety. 4th-math credit applies only to
            students going on to a Georgia technical college, and only when all three courses are passed.
          </p>
          <div className="mt-5">
            <GeorgiaPathwayFinder pathways={cards} />
          </div>
        </section>

        <section id="paying" className="mt-14 scroll-mt-24 print:break-before-page">
          <h2 className="font-display text-3xl font-bold text-ink">How to pay for training in Georgia</h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-steel">
            Most construction training in Georgia can be free or close to it. Grouped by where the student is now.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {GA_MONEY.map((grp) => (
              <div key={grp.id} className="border border-hairline bg-white p-5 print:break-inside-avoid">
                <h3 className="font-display text-2xl font-bold text-ink">{grp.title}</h3>
                <p className="mt-0.5 text-sm text-steel">{grp.intro}</p>
                <ul className="mt-4 space-y-4">
                  {grp.items.map((i) => (
                    <li key={i.name} className="text-sm leading-relaxed">
                      <a href={i.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:underline">
                        {i.name}
                      </a>
                      <p className="text-ink">{i.what}</p>
                      <p className="text-xs text-steel">{i.how}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {dates.length > 0 && (
          <section id="dates" className="mt-14 scroll-mt-24 rounded-lg bg-ink p-6 text-paper print:break-inside-avoid sm:p-8">
            <h2 className="font-display text-3xl font-bold">Upcoming dates for the counseling calendar</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dates.map((d) => (
                <li key={d.start + d.what} className="border-t-[3px] border-[#F2C200] pt-2">
                  <p className="font-mono text-sm font-semibold text-[#F2C200]">
                    {d.label}, {d.start.slice(0, 4)}
                  </p>
                  <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-sm text-paper hover:underline">
                    {d.what}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14 border border-hairline bg-paper p-6 print:hidden">
          <h2 className="font-display text-2xl font-bold text-ink">More for Georgia counselors</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <NextStep href="/states/georgia" title="Georgia field guide" body="Pay, licensing and ways in for 25 trades." />
            <NextStep href="/counselors" title="For Counselors" body="Lessons, printables and the pathway map." />
            <NextStep href="/quizzes/find-your-career" title="Career quiz" body="Help a student find which trade fits." />
          </div>
        </section>

        <section id="sources" className="mt-14 scroll-mt-24 border-t border-hairline pt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-steel">Sources (checked {checked})</h2>
          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-steel">
            {GA_PATHWAY_SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} className="text-navy hover:underline" target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
            <li>Each program, grant and scholarship above links to its own site.</li>
          </ul>
          <p className="mt-4 text-xs text-steel">
            Course offerings vary by school; check with your district&rsquo;s CTAE director. BreakGroundU isn&rsquo;t affiliated with any program
            or agency listed here, and no one paid to be included. Spot something out of date? Email contact@breakgroundu.com.
          </p>
        </section>
      </div>
    </>
  );
}

function Marker({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div className="relative flex flex-col-reverse border border-hairline bg-white px-4 pb-3 pt-4">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#1B5E3B]" />
      <dt className="text-xs leading-snug text-steel">
        <span className="block font-semibold text-ink">{label}</span>
        {note}
      </dt>
      <dd className="font-display text-3xl font-bold text-[#1B5E3B]">{value}</dd>
    </div>
  );
}

function NextStep({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link href={href} className="group block border border-hairline bg-white p-4 hover:border-[#1B5E3B]">
      <span className="block font-semibold text-navy group-hover:underline">{title} →</span>
      <span className="mt-1 block text-sm text-steel">{body}</span>
    </Link>
  );
}

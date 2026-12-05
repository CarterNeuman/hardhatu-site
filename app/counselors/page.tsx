import type { Metadata } from "next";
import Link from "next/link";
import { COUNSELOR_LESSONS } from "@/lib/counselor-lessons";
import { COUNSELOR_GUIDES, PRINTABLES, STATE_PATHWAY_PAGES } from "@/lib/counselor-library";
import { CounselorLibraryHeader, FeedbackSection, LessonCard, ResourceCard, ShelfHeading } from "@/components/CounselorLibrary";
import { COUNSELOR_FAQ } from "@/lib/counselor-faq";
import { MyStatePathwaysCard } from "@/components/CounselorStatePathways";
import { SchoolLinkMaker } from "@/components/SchoolLinkMaker";
import { CounselorStatePicker, MyStateGuideLink } from "@/components/CounselorStateTools";

export const metadata: Metadata = {
  title: "For Counselors: The Construction Careers Library",
  description:
    "A free, ad-free library for school counselors in every state: construction pathway guides, ready-to-teach lesson plans with standards and worksheets, printable handouts, and resources for families.",
};

// /counselors: the counselor library's front door. Each shelf shows a few
// items and links to its own page (pathways, lessons, printables, families).
// Shelf ids keep the old section anchors (#pathways, #lessons, #session,
// #printables, #families, #school-link) landing somewhere sensible.

// The FAQ questions an administrator asks first, shown on the home page.
const TOP_FAQ = ["free", "accounts", "student-data"];

export default function CounselorsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <CounselorLibraryHeader
        current="/counselors"
        title="The Counselor Library"
        intro="You have hundreds of students and not enough hours to learn 25 trades. We did that part. Everything here is free, researched from official sources, and ready to use in your office or classroom tomorrow."
      />

      <div className="mt-6 rounded-lg border border-hairline bg-white p-4 print:hidden">
        <CounselorStatePicker guides={COUNSELOR_GUIDES} />
      </div>

      {/* Start here */}
      <section aria-labelledby="start-here" className="mt-10">
        <h2 id="start-here" className="font-display text-3xl font-bold text-ink">
          Start Here
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { n: "1", t: "In a one-on-one", d: "Look up the student's CTE pathway and send them the matching career pages and state guide.", href: "/counselors/pathways", l: "Pathways" },
            { n: "2", t: "With a whole class", d: "Pick a ready-to-teach lesson plan, each with standards, timing and a printable worksheet.", href: "/counselors/lessons", l: "Lesson plans" },
            { n: "3", t: "With families", d: "Send home the parent handout or paste a ready-made message into your newsletter.", href: "/counselors/families", l: "Families" },
          ].map((w) => (
            <li key={w.n}>
              <Link href={w.href} className="group block h-full rounded-lg border border-hairline bg-white p-5 hover:border-navy">
                <span className="font-display text-3xl font-bold text-amber">{w.n}</span>
                <span className="mt-1 block font-semibold text-ink">{w.t}</span>
                <span className="mt-1 block text-sm leading-relaxed text-steel">{w.d}</span>
                <span className="mt-3 inline-block text-sm font-semibold text-navy group-hover:underline">{w.l} &rarr;</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Pathways shelf */}
      <section id="pathways" aria-labelledby="pathways-h" className="mt-14 scroll-mt-24">
        <ShelfHeading
          id="pathways-h"
          title="Pathways"
          blurb={`The pathway map for any state, plus one page per state on graduation credit, high-demand jobs and how to pay. ${STATE_PATHWAY_PAGES.size} of 50 states ready, the rest coming soon.`}
          href="/counselors/pathways"
          linkLabel="All pathways"
        />
        <div className="mt-5">
          <MyStatePathwaysCard guides={COUNSELOR_GUIDES} live={[...STATE_PATHWAY_PAGES]} />
        </div>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          <li>
            <ResourceCard
              item={{
                href: "/counselors/pathways",
                title: "Construction CTE pathway map",
                body: "Carpentry, Electrical, Welding and 8 more: the careers, state guide pages and lessons that match each pathway.",
                tag: "Every state",
              }}
            />
          </li>
          <li>
            <MyStateGuideLink
              guides={COUNSELOR_GUIDES}
              className="group block h-full rounded-lg border border-hairline bg-white p-5 hover:border-navy"
              label="{state} field guide"
              fallback="Your state's field guide"
              description="Pay at every stage, which trades need a license, apprenticeships, free technical college options and high school pathways."
            />
          </li>
        </ul>
      </section>

      {/* Lessons shelf */}
      <section id="lessons" aria-labelledby="lessons-h" className="mt-14 scroll-mt-24">
        <span id="session" aria-hidden="true" />
        <ShelfHeading
          id="lessons-h"
          title="Lesson Plans"
          blurb="No prep beyond a quick look: goals, standards, minute-by-minute steps, an exit ticket and a printable worksheet."
          href="/counselors/lessons"
          linkLabel={`All ${COUNSELOR_LESSONS.length} lesson plans`}
        />
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {COUNSELOR_LESSONS.slice(0, 3).map((l) => (
            <li key={l.slug}>
              <LessonCard l={l} />
            </li>
          ))}
        </ul>
      </section>

      {/* Printables shelf */}
      <section id="printables" aria-labelledby="printables-h" className="mt-14 scroll-mt-24">
        <ShelfHeading
          id="printables-h"
          title="Printables"
          blurb="Posters, handouts and guides that print cleanly on letter paper."
          href="/counselors/printables"
          linkLabel="All printables"
        />
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINTABLES.slice(0, 4).map((p) => (
            <li key={p.href}>
              {p.href === "state-guide" ? (
                <MyStateGuideLink
                  guides={COUNSELOR_GUIDES}
                  className="group block h-full rounded-lg border border-hairline bg-white p-5 hover:border-navy"
                  label={`{state} ${p.title}`}
                  fallback={`Your state's ${p.title}`}
                  description={p.body}
                />
              ) : (
                <ResourceCard item={p} />
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Families shelf */}
      <section id="families" aria-labelledby="families-h" className="mt-14 scroll-mt-24">
        <ShelfHeading
          id="families-h"
          title="Families"
          blurb="Parents are often the deciding vote. Give them straight answers about pay, getting in and the honest downsides."
          href="/counselors/families"
          linkLabel="Family resources"
        />
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          <li>
            <ResourceCard item={{ href: "/for-parents", title: "Parents page", body: "“Is construction a real option for my teenager?” answered straight." }} />
          </li>
          <li>
            <ResourceCard item={{ href: "/counselors/parent-handout", title: "Printable parent handout", body: "One page to send home or hand out at a parent night." }} />
          </li>
          <li>
            <ResourceCard item={{ href: "/counselors/families#message", title: "Newsletter message", body: "A ready-to-paste paragraph for a family email or school newsletter." }} />
          </li>
        </ul>
      </section>

      {/* Common questions */}
      <section id="faq" aria-labelledby="faq-h" className="mt-14 scroll-mt-24">
        <ShelfHeading
          id="faq-h"
          title="Common Questions"
          blurb="What administrators and families usually ask before a site goes in front of students."
          href="/counselors/faq"
          linkLabel="All questions"
        />
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {COUNSELOR_FAQ.flatMap((g) => g.items)
            .filter((item) => TOP_FAQ.includes(item.id))
            .sort((a, b) => TOP_FAQ.indexOf(a.id) - TOP_FAQ.indexOf(b.id))
            .map((item) => (
              <li key={item.id}>
                <Link href={`/counselors/faq#${item.id}`} className="group flex h-full flex-col rounded-lg border border-hairline bg-white p-5 hover:border-navy">
                  <span className="font-semibold text-ink group-hover:text-navy group-hover:underline">{item.q}</span>
                  <span className="mt-2 text-sm leading-relaxed text-steel">{item.a[0]}</span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      {/* Why trust it */}
      <section aria-labelledby="trust-h" className="mt-14 rounded-lg border-2 border-ink bg-white p-6 sm:p-8">
        <h2 id="trust-h" className="font-display text-2xl font-bold text-ink">
          Why You Can Hand This to Any Student
        </h2>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2">
          <li>
            <p className="font-semibold text-ink">Free, with no ads</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              Students will not see ads or sponsored career pages. The careers are described as they are, hard parts included.
            </p>
          </li>
          <li>
            <p className="font-semibold text-ink">Sourced and dated</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              Pay comes from U.S. Bureau of Labor Statistics data. Licensing and training details come from the state&rsquo;s own agencies
              and schools, with the date we checked them.
            </p>
          </li>
          <li>
            <p className="font-semibold text-ink">Built for the student who isn&rsquo;t sure college is the path</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              100+ construction careers, from the trades to estimating, design and project management, so students who do want college
              see where it leads in construction too.
            </p>
          </li>
          <li>
            <p className="font-semibold text-ink">Student privacy</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              We never sell personal information. We only look at usage in totals, never individual students. Details are in our{" "}
              <Link href="/privacy" className="font-semibold text-navy hover:underline">
                privacy policy
              </Link>
              .
            </p>
          </li>
        </ul>
      </section>

      {/* School link */}
      <section id="school-link" aria-labelledby="school-link-h" className="mt-14 scroll-mt-24 print:hidden">
        <h2 id="school-link-h" className="font-display text-3xl font-bold text-ink">
          Get Your School&rsquo;s Own Link
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-steel">
          Share this link instead of the plain address and visits from your school are counted separately. Email us any time and we will
          tell you how many students it brought in. We only ever see totals, never who the students are.
        </p>
        <SchoolLinkMaker />
      </section>

      <FeedbackSection page="/counselors" />
    </div>
  );
}

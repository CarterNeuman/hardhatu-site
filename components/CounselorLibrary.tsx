import Link from "next/link";
import { COUNSELOR_GUIDES, LIBRARY_NAV, type LibraryItem } from "@/lib/counselor-library";
import { CounselorFeedbackForm } from "@/components/CounselorFeedbackForm";
import type { CounselorLesson } from "@/lib/counselor-lessons";

// Shared pieces of the counselor library pages (server components).

export function CounselorLibraryHeader({ current, title, intro }: { current: string; title: string; intro: string }) {
  return (
    <>
      <nav className="mb-3 text-sm text-steel print:hidden" aria-label="Breadcrumb">
        <Link href="/resources" className="hover:underline">
          Resources
        </Link>{" "}
        /{" "}
        {current === "/counselors" ? (
          <span className="text-ink">For Counselors</span>
        ) : (
          <>
            <Link href="/counselors" className="hover:underline">
              For Counselors
            </Link>{" "}
            / <span className="text-ink">{LIBRARY_NAV.find((n) => n.href === current)?.label}</span>
          </>
        )}
      </nav>
      <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wide text-amber">
        <span aria-hidden="true" className="h-px w-5 bg-amber" />
        Counselor library
      </p>
      <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-steel">{intro}</p>
      <LibraryNav current={current} />
    </>
  );
}

export function LibraryNav({ current }: { current: string }) {
  return (
    <nav aria-label="Counselor library" className="mt-6 flex flex-wrap gap-2 border-b border-hairline pb-3 print:hidden">
      {LIBRARY_NAV.map((n) => {
        const on = n.href === current;
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={on ? "page" : undefined}
            className={`rounded-sm px-3 py-1.5 text-sm font-semibold ${on ? "bg-ink text-paper" : "border border-hairline bg-white text-ink hover:border-ink"}`}
          >
            {n.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function ShelfHeading({ id, title, blurb, href, linkLabel }: { id: string; title: string; blurb: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h2 id={id} className="font-display text-3xl font-bold text-ink">
          {title}
        </h2>
        <p className="mt-1 max-w-3xl leading-relaxed text-steel">{blurb}</p>
      </div>
      {href && (
        <Link href={href} className="shrink-0 text-sm font-semibold text-navy hover:underline">
          {linkLabel ?? "See all"} &rarr;
        </Link>
      )}
    </div>
  );
}

export function ResourceCard({ item }: { item: LibraryItem }) {
  return (
    <Link href={item.href} className="group flex h-full flex-col rounded-lg border border-hairline bg-white p-5 hover:border-navy">
      {item.tag && <span className="self-start rounded-sm bg-amber-soft px-2 py-0.5 text-xs font-bold text-ink">{item.tag}</span>}
      <span className={`${item.tag ? "mt-3" : ""} font-semibold text-ink group-hover:text-navy group-hover:underline`}>{item.title}</span>
      <span className="mt-1 text-sm leading-relaxed text-steel">{item.body}</span>
    </Link>
  );
}

export function LessonCard({ l }: { l: CounselorLesson }) {
  return (
    <Link
      href={`/counselors/lessons/${l.slug}`}
      className="group flex h-full flex-col rounded-lg border border-hairline bg-white p-5 hover:border-navy"
    >
      <span className={`self-start rounded-sm px-2 py-0.5 text-xs font-bold ${l.band === "explore" ? "bg-amber-soft text-ink" : "bg-ink text-paper"}`}>
        {l.grades} &middot; {l.minutes} min
      </span>
      <span className="mt-3 font-display text-xl font-bold leading-tight text-ink group-hover:text-navy group-hover:underline">{l.title}</span>
      <span className="mt-2 text-sm leading-relaxed text-steel">{l.oneLine}</span>
      <span className="mt-3 text-xs leading-relaxed text-steel">
        <span className="font-semibold text-ink">Standards:</span> {[...l.asca, ...l.crp].join(", ")}
      </span>
      <span className="mt-auto pt-3 text-sm font-semibold text-navy">Open the lesson plan &rarr;</span>
    </Link>
  );
}

// A short pointer to the feedback form, for library pages that don't carry
// the form itself.
export function TellUsBox() {
  return (
    <section className="mt-14 rounded-lg bg-ink p-6 text-paper sm:p-8 print:hidden">
      <h2 className="font-display text-2xl font-bold">Tell Us What Would Help</h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-paper/85">
        This library is built for school counselors, and we would like to hear what is missing: your state&rsquo;s own pathway names, a
        different handout, a lesson you wish you had.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link href="/counselors#feedback" className="inline-block rounded-sm bg-[#F2C200] px-4 py-2 text-sm font-bold text-ink hover:brightness-95">
          Send feedback
        </Link>
        <a href="mailto:contact@breakgroundu.com" className="text-sm font-semibold text-paper underline underline-offset-2 hover:text-[#F2C200]">
          or email contact@breakgroundu.com
        </a>
      </div>
    </section>
  );
}

// The feedback form with its heading, for /counselors and /counselors/faq.
export function FeedbackSection({ page }: { page: string }) {
  const states = COUNSELOR_GUIDES.map((g) => ({ code: g.code, name: g.name })).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <section id="feedback" aria-labelledby="feedback-h" className="mt-14 scroll-mt-24 print:hidden">
      <h2 id="feedback-h" className="font-display text-3xl font-bold text-ink">
        Tell Us What Would Help
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-steel">
        This library is built for counselors, so you decide what comes next. Two minutes, no account needed, and every question is optional:
        just tell us one thing.
      </p>
      <div className="mt-5">
        <CounselorFeedbackForm states={states} page={page} />
      </div>
    </section>
  );
}

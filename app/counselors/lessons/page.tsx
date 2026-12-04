import type { Metadata } from "next";
import Link from "next/link";
import { COUNSELOR_LESSONS } from "@/lib/counselor-lessons";
import { CounselorLibraryHeader, LessonCard, TellUsBox } from "@/components/CounselorLibrary";

export const metadata: Metadata = {
  title: "Construction Career Lesson Plans for Counselors",
  description:
    "Free, ready-to-teach construction career lesson plans for grades 9-12, each with ASCA and Career Ready Practice standards, minute-by-minute steps, an exit ticket and a printable worksheet.",
};

// /counselors/lessons: every counselor lesson plan, grouped by grade band.
export default function CounselorLessonsPage() {
  const bands = [
    { id: "grades-9-10", title: "Grades 9-10: Explore", lessons: COUNSELOR_LESSONS.filter((l) => l.band === "explore") },
    { id: "grades-11-12", title: "Grades 11-12: Compare and Act", lessons: COUNSELOR_LESSONS.filter((l) => l.band !== "explore") },
  ].filter((b) => b.lessons.length > 0);

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <CounselorLibraryHeader
        current="/counselors/lessons"
        title="Lesson Plans"
        intro="No prep beyond a quick look. Each plan has goals, the standards it covers, minute-by-minute steps, tips, an exit ticket with a sample answer, and a printable student worksheet. Works for an advisement period, a CTE class or a career day."
      />

      {bands.map((b) => (
        <section key={b.id} id={b.id} aria-labelledby={`${b.id}-h`} className="mt-10 scroll-mt-24">
          <h2 id={`${b.id}-h`} className="font-display text-3xl font-bold text-ink">
            {b.title}
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {b.lessons.map((l) => (
              <li key={l.slug}>
                <LessonCard l={l} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-6 text-xs text-steel">
        Standards: ASCA Student Standards (American School Counselor Association, 2021) and the CTE Career Ready Practices (Advance CTE).
        Each plan lists only the standards it actually practices.
      </p>

      <section className="mt-12 border border-hairline bg-paper p-6">
        <h2 className="font-display text-2xl font-bold text-ink">Pair a Lesson With</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Link href="/quizzes/find-your-career" className="group block border border-hairline bg-white p-4 hover:border-navy">
            <span className="block font-semibold text-navy group-hover:underline">The career quiz &rarr;</span>
            <span className="mt-1 block text-sm text-steel">About 5 minutes; most lessons start with it.</span>
          </Link>
          <Link href="/lessons" className="group block border border-hairline bg-white p-4 hover:border-navy">
            <span className="block font-semibold text-navy group-hover:underline">Student lessons &rarr;</span>
            <span className="mt-1 block text-sm text-steel">Self-paced construction lessons that print as worksheets.</span>
          </Link>
          <Link href="/counselors/printables" className="group block border border-hairline bg-white p-4 hover:border-navy">
            <span className="block font-semibold text-navy group-hover:underline">Printables &rarr;</span>
            <span className="mt-1 block text-sm text-steel">Posters, handouts and state guides.</span>
          </Link>
        </div>
      </section>

      <TellUsBox />
    </div>
  );
}

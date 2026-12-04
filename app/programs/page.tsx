import type { Metadata } from "next";
import Link from "next/link";
import { getAllContent } from "@/lib/content";
import { ProgramsDirectory, type SearchableProgram } from "@/components/ProgramsDirectory";
import { STATE_GUIDES } from "@/lib/state-guides";
import { assertProgramLinks } from "@/lib/program-links-check";

// Fails the build if a state guide links to a program page that doesn't exist.
assertProgramLinks();

export const metadata: Metadata = {
  title: "Find a Program",
  description:
    "Construction apprenticeships, training programs and courses: national union and non-union programs and certifications, plus local apprenticeships, technical colleges and free training in all 50 states.",
};

// Scope rule (2026-11-13, extended 2026-12-02): national programs get
// their own pages here. State-specific programs (colleges, free state
// training, local apprenticeship centers) stay in the state guides as the
// single source of truth, and show up here as listings when a visitor
// picks a state (components/ProgramsDirectory.tsx, lib/state-programs.ts).
export default function ProgramsIndexPage() {
  const { programs, byId } = getAllContent();

  // Derive each program's career category (e.g. "Field & Trades") from its
  // careerIds, since Program has no native category field of its own.
  // Passed down so the client-side search box can match a category name
  // even when that word doesn't appear in the program's title or tagline.
  const enriched: SearchableProgram[] = programs.map((program) => {
    const categories = Array.from(
      new Set(
        program.careerIds
          .map((id) => byId.get(id))
          .filter((node) => node?.type === "career")
          .map((node) => (node as { category: string }).category)
      )
    );
    return { ...program, categories };
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wide text-amber">
        <span aria-hidden="true" className="h-px w-5 bg-amber" />
        Training Directory
      </p>
      <h1 className="font-display text-4xl font-bold text-ink">Find an Apprenticeship or Training Program</h1>
      <p className="mt-3 max-w-2xl text-steel">
        {programs.length} national programs, plus the local apprenticeships, technical colleges and free training
        programs in every state. Pick your state to see what&rsquo;s near you.
      </p>

      <div className="mt-6 flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-2 border-l-4 border-[#1B5E3B] bg-white px-5 py-4">
        <p className="text-sm text-ink">
          <span className="font-semibold">Want the local version?</span> State guides name the actual training
          centers, schools and free state programs near you.
        </p>
        <Link href="/states" className="text-sm font-semibold text-[#1B5E3B] hover:underline">
          Find your state&rsquo;s guide →
        </Link>
      </div>

      <ProgramsDirectory programs={enriched} states={STATE_GUIDES.map((g) => ({ code: g.code, name: g.name, slug: g.slug }))} />

      <p className="mt-12 border-t border-hairline pt-6 text-sm text-steel">
        Know a national program we&rsquo;re missing?{" "}
        <a href="mailto:contact@breakgroundu.com" className="font-semibold text-navy hover:underline">
          Tell us what&rsquo;s missing
        </a>
        .
      </p>
    </div>
  );
}

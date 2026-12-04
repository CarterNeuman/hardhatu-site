import type { Metadata } from "next";
import { COUNSELOR_GUIDES, PRINTABLES } from "@/lib/counselor-library";
import { CounselorLibraryHeader, ResourceCard, TellUsBox } from "@/components/CounselorLibrary";
import { MyStateGuideLink } from "@/components/CounselorStateTools";

export const metadata: Metadata = {
  title: "Printable Construction Career Handouts for Counselors",
  description:
    "Free printables for school counselors: a career-center poster, a parent handout, state field guides, state pathway guides, College vs. Trades comparisons and lesson worksheets.",
};

// /counselors/printables: everything in the library that's made to print.
export default function CounselorPrintablesPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <CounselorLibraryHeader
        current="/counselors/printables"
        title="Printables"
        intro="For your wall, your office and the folder you send home. Every page here prints cleanly on letter paper; use your browser's Print button or save as PDF."
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {PRINTABLES.map((p) => (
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
      <TellUsBox />
    </div>
  );
}

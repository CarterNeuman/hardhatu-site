import type { Metadata } from "next";
import { FAMILY_MESSAGE } from "@/lib/counselor-library";
import { CounselorLibraryHeader, ResourceCard, TellUsBox } from "@/components/CounselorLibrary";
import { CopyBox } from "@/components/CopyBox";

export const metadata: Metadata = {
  title: "Construction Career Resources for Families",
  description:
    "Help families see construction as a real option: the BreakGroundU parents page, a printable parent handout and a ready-to-paste message for school newsletters.",
};

// /counselors/families: what a counselor sends home.
export default function CounselorFamiliesPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <CounselorLibraryHeader
        current="/counselors/families"
        title="Families"
        intro="Parents are often the deciding vote. Point them to straight answers: pay in their state, how teens get in, the honest downsides, and the warning signs to check before signing up for any program."
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        <li>
          <ResourceCard
            item={{ href: "/for-parents", title: "Parents page", body: "“Is construction a real option for my teenager?” answered straight, with pay in their state.", tag: "Web page" }}
          />
        </li>
        <li>
          <ResourceCard
            item={{ href: "/counselors/parent-handout", title: "Printable parent handout", body: "One page to send home or hand out at a parent night.", tag: "1 page" }}
          />
        </li>
        <li>
          <ResourceCard
            item={{ href: "/career-changers", title: "For a parent changing careers", body: "Some parents are looking at the trades for themselves. This page is for adults switching in.", tag: "Web page" }}
          />
        </li>
        <li>
          <ResourceCard
            item={{ href: "/student-loan-roi", title: "College vs. Trades", body: "Cost, debt and pay side by side, for the family weighing a four-year degree against a trade.", tag: "Comparison" }}
          />
        </li>
      </ul>

      <section id="message" aria-labelledby="message-h" className="mt-12 scroll-mt-24">
        <h2 id="message-h" className="font-display text-3xl font-bold text-ink">
          A message for your newsletter
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-steel">Paste it into a family email, a newsletter or a school social post.</p>
        <div className="mt-4 max-w-3xl">
          <CopyBox label="A message you can paste into a family email or newsletter" text={FAMILY_MESSAGE} />
        </div>
      </section>

      <TellUsBox />
    </div>
  );
}

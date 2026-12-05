import type { Metadata } from "next";
import Link from "next/link";
import { COUNSELOR_FAQ } from "@/lib/counselor-faq";
import { CounselorLibraryHeader, FeedbackSection } from "@/components/CounselorLibrary";
import { OpenDetailsFromHash } from "@/components/OpenDetailsFromHash";

export const metadata: Metadata = {
  title: "Educator FAQ: Counselor Library",
  description:
    "Answers for school counselors, CTE teachers and administrators: whether BreakGroundU is free, what students need an account for, what data is collected, standards alignment and where the numbers come from.",
};

// /counselors/faq: the questions counselors and administrators ask before
// sharing the site with students. Content lives in lib/counselor-faq.ts.

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: COUNSELOR_FAQ.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a.join(" ") },
    })),
  ),
};

export default function CounselorFaqPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <OpenDetailsFromHash />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <CounselorLibraryHeader
        current="/counselors/faq"
        title="Educator FAQ"
        intro="Straight answers to what counselors, CTE teachers and administrators ask before sharing BreakGroundU with students: cost, accounts, student privacy, standards and where the numbers come from."
      />

      <nav aria-label="FAQ topics" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm print:hidden">
        {COUNSELOR_FAQ.map((g) => (
          <a key={g.title} href={`#${slug(g.title)}`} className="font-semibold text-navy hover:underline">
            {g.title}
          </a>
        ))}
        <a href="#feedback" className="font-semibold text-navy hover:underline">
          Send Feedback
        </a>
      </nav>

      <div className="mt-8 space-y-12">
        {COUNSELOR_FAQ.map((g) => (
          <section key={g.title} id={slug(g.title)} aria-labelledby={`${slug(g.title)}-h`} className="scroll-mt-24">
            <h2 id={`${slug(g.title)}-h`} className="font-display text-3xl font-bold text-ink">
              {g.title}
            </h2>
            <div className="mt-4 divide-y divide-hairline rounded-lg border border-hairline bg-white">
              {g.items.map((item) => (
                <details key={item.id} id={item.id} className="group scroll-mt-24 p-5 open:bg-paper/40">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink marker:hidden">
                    <span>{item.q}</span>
                    <span aria-hidden="true" className="mt-0.5 shrink-0 text-xl leading-none text-amber transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-steel">
                    {item.a.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {item.links && (
                      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        {item.links.map((l) => (
                          <Link key={l.href} href={l.href} className="font-semibold text-navy hover:underline">
                            {l.label} &rarr;
                          </Link>
                        ))}
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-10 text-steel">
        Didn&rsquo;t see your question? Ask it in the form below or email{" "}
        <a href="mailto:contact@breakgroundu.com" className="font-semibold text-navy hover:underline">
          contact@breakgroundu.com
        </a>
        .
      </p>

      <FeedbackSection page="/counselors/faq" />
    </div>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

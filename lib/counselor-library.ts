// The counselor library (/counselors and its shelf pages): shared data.
//
// STATE_PATHWAY_PAGES lists the states whose /states/<slug>/pathways page is
// built. Every other state shows as "Coming soon" across the library. Add a
// slug here when a new state's pathway page ships (and add the route's
// generateStaticParams entry in app/states/[slug]/pathways/page.tsx).

import { STATE_GUIDES } from "@/lib/state-guides";
import { FOUNDATION_COURSE, CTE_PATHWAYS } from "@/lib/counselor-pathways";
import type { CounselorGuide } from "@/components/CounselorStateTools";

export const STATE_PATHWAY_PAGES = new Set<string>(["georgia"]);

// Every state guide, trimmed to what the browser needs to point a pathway's
// trades at the counselor's chosen state (just the trade slugs the map uses).
const MAP_TRADES = new Set([FOUNDATION_COURSE, ...CTE_PATHWAYS].flatMap((p) => p.guideTrades));
export const COUNSELOR_GUIDES: CounselorGuide[] = STATE_GUIDES.map((g) => ({
  slug: g.slug,
  name: g.name,
  code: g.code,
  trades: g.trades.map((t) => t.slug).filter((t) => MAP_TRADES.has(t)),
}));

// The library's sections, in nav order.
export const LIBRARY_NAV: { href: string; label: string }[] = [
  { href: "/counselors", label: "Library" },
  { href: "/counselors/pathways", label: "Pathways" },
  { href: "/counselors/lessons", label: "Lesson Plans" },
  { href: "/counselors/printables", label: "Printables" },
  { href: "/counselors/families", label: "Families" },
  { href: "/counselors/faq", label: "FAQ" },
];

export type LibraryItem = { href: string; title: string; body: string; tag?: string };

// href "state-guide" = the counselor's chosen state's field guide (filled in
// the browser by MyStateGuideLink).
export const PRINTABLES: LibraryItem[] = [
  { href: "/counselors/poster", title: "Career-center poster", body: "One page for your wall or door, pointing students to the career quiz.", tag: "1 page" },
  { href: "/counselors/parent-handout", title: "Parent handout", body: "A plain-language page for families wondering whether the trades are a real option.", tag: "1 page" },
  { href: "state-guide", title: "field guide", body: "Pay, licensing and ways in for the main trades in your state. Print the whole guide or a single trade.", tag: "State guide" },
  { href: "/states/georgia/pathways", title: "Georgia pathways and how to pay", body: "Every Georgia construction pathway, what it counts toward, and the grants and scholarships after it. Prints as a handout.", tag: "Georgia" },
  { href: "/student-loan-roi", title: "College vs. Trades", body: "Side-by-side cost and pay comparison for 21 trades in all 50 states.", tag: "Comparison" },
  { href: "/lessons", title: "Lesson worksheets", body: "Any lesson prints as a worksheet with its check-in questions, plus a separate answer key for you.", tag: "Worksheets" },
  { href: "/states", title: "Field guides for every state", body: "The same guide for all 50 states, for students who plan to work across a state line or move after graduation.", tag: "All states" },
];

export const FAMILY_MESSAGE =
  "Is construction a good option for your student? Many construction careers start with paid training instead of tuition, and they pay well.\n\nBreakGroundU is a free guide (no ads) that shows what these careers pay in our state, how high schoolers get started, the honest downsides, and what to watch for before signing up for any program:\nhttps://www.breakgroundu.com/for-parents\n\nYour student can also take the free career quiz: https://www.breakgroundu.com/quizzes/find-your-career";

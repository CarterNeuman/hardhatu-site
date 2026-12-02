import { STATE_GUIDES, type StateGuide, type TrainingOption } from "@/lib/state-guides";

// The programs directory's state view, built from the state field guides
// (single source of truth: when a guide's training list changes, the
// directory follows). Each guide lists training per trade; the same
// program often appears under several trades, so entries are merged by
// name within a state.
//  - local: programs particular to the state (a community college system,
//    a free state boot camp, a specific union JATC that isn't tied to one
//    of our national program pages). Shown as listings, not pages.
//  - branches: the state's local door into a national program we have a
//    page for (programSlug), e.g. the Atlanta Electrical JATC for the
//    IBEW-NECA apprenticeship.

export type StateProgramKind = TrainingOption["kind"];

export const KIND_LABEL: Record<StateProgramKind, string> = {
  union: "Union apprenticeship",
  "open-shop": "Non-union apprenticeship",
  college: "Technical or community college",
  "free-training": "Free training",
  "high-school": "High school program",
};

export type StateProgramListing = {
  name: string;
  kind: StateProgramKind;
  where: string;
  detail: string;
  url?: string;
  trades: { slug: string; name: string }[];
};

export type NationalBranch = {
  programSlug: string;
  name: string;
  where: string;
  url?: string;
  // The guide's catch-all line ("check the union's site for your local")
  // rather than a named local.
  generic: boolean;
};

export type StatePrograms = {
  code: string;
  name: string;
  slug: string;
  local: StateProgramListing[];
  branches: NationalBranch[];
};

const GENERIC_WHERE = /^Check the/i;
// Guide lines that describe a path rather than a program ("Learn on the
// job": get hired as a helper). Right for the guide, not a listing.
const NOT_A_PROGRAM = new Set(["Learn on the job"]);

function collect(g: StateGuide): StatePrograms {
  const local = new Map<string, StateProgramListing>();
  const branches = new Map<string, NationalBranch>();
  for (const t of g.trades) {
    for (const o of t.training) {
      if (o.programSlug) {
        // Same local under two spellings (same site) counts once.
        const key = `${o.programSlug}|${o.url ?? o.name}`;
        if (!branches.has(key)) {
          branches.set(key, {
            programSlug: o.programSlug,
            name: o.name,
            where: o.where,
            url: o.url,
            generic: GENERIC_WHERE.test(o.where),
          });
        }
        continue;
      }
      if (NOT_A_PROGRAM.has(o.name)) continue;
      const existing = local.get(o.name);
      if (existing) {
        if (!existing.trades.some((x) => x.slug === t.slug)) existing.trades.push({ slug: t.slug, name: t.name });
      } else {
        local.set(o.name, {
          name: o.name,
          kind: o.kind,
          where: o.where,
          detail: o.detail,
          url: o.url,
          trades: [{ slug: t.slug, name: t.name }],
        });
      }
    }
  }
  const kindOrder: StateProgramKind[] = ["free-training", "union", "open-shop", "college", "high-school"];
  return {
    code: g.code,
    name: g.name,
    slug: g.slug,
    local: [...local.values()].sort((a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind) || a.name.localeCompare(b.name)),
    branches: [...branches.values()],
  };
}

export function getStatePrograms(code: string): StatePrograms | undefined {
  const g = STATE_GUIDES.find((x) => x.code === code.toUpperCase());
  return g ? collect(g) : undefined;
}

export function getAllStatePrograms(): StatePrograms[] {
  return STATE_GUIDES.map(collect);
}

// Every state's local branches of one national program, for the
// program's own page ("Where it runs").
export function getProgramBranches(programSlug: string) {
  return getAllStatePrograms()
    .map((s) => ({ code: s.code, name: s.name, slug: s.slug, branches: s.branches.filter((b) => b.programSlug === programSlug) }))
    .filter((s) => s.branches.length > 0);
}

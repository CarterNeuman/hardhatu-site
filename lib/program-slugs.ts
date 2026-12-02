import type { TrainingOption } from "@/lib/state-guides";

// One place that decides which national program page (content/programs)
// a state-guide training entry belongs to. The guides were written over
// several sweeps and spell the same program a few ways
// ("iron-workers-apprenticeship" vs the page's "ironworkers-apprenticeship"),
// and some name a local branch of a national program without tagging it
// at all (an IEC chapter, an MC3 class). Everything that links a guide
// entry to /programs/<slug> goes through resolveProgramSlug, so a wrong
// spelling can't produce a dead link.

// Old spelling -> program page slug. null = a union program we don't have
// a national page for yet: shown as a plain state listing instead.
const ALIASES: Record<string, string | null> = {
  "iron-workers-apprenticeship": "ironworkers-apprenticeship",
  "ubc-carpenters-apprenticeship": "ubc-carpenter-apprenticeship",
  "carpenter-apprenticeship": "ubc-carpenter-apprenticeship",
  "bac-bricklayers-apprenticeship": "bac-bricklayer-apprenticeship",
  "neiep-elevator-apprenticeship": "neiep-elevator-constructor-apprenticeship",
  "oe-equipment-operator-apprenticeship": "iuoe-heavy-equipment-operator-apprenticeship",
  "operating-engineers-apprenticeship": "iuoe-heavy-equipment-operator-apprenticeship",
  "iuoe-equipment-operator-apprenticeship": "iuoe-heavy-equipment-operator-apprenticeship",
  "ibew-electrician-apprenticeship": "ibew-neca-electrical-apprenticeship",
  "iupat-glaziers-apprenticeship": "iupat-glazier-apprenticeship",
  "ua-669-sprinkler-fitter-apprenticeship": "ua-sprinkler-fitter-apprenticeship",
  "finishing-trades-institute-apprenticeship": null,
  "re-jatc-solar-apprenticeship": null,
  "hfiaw-insulator-apprenticeship": null,
};

// Untagged entries recognized by name as a local door into a national
// program. Order matters: first match wins.
const BY_NAME: [RegExp, string][] = [
  [/\bIEC\b|Independent Electrical Contractors/, "iec-electrical-apprenticeship"],
  [/\bMC3\b|Apprenticeship Readiness Program/, "tradesfutures-apprenticeship-readiness"],
  [/\bNCCCO\b/, "nccco-crane-operator-certification"],
  [/YouthBuild/i, "youthbuild"],
  [/ACE Mentor/i, "ace-mentor-program"],
  [/Helmets to Hardhats/i, "helmets-to-hardhats"],
  [/SkillsUSA/i, "skillsusa"],
  [/\bPHCC\b|Plumbing-Heating-Cooling Contractors/, "phcc-plumbing-hvac-apprenticeship"],
  [/Home Builders Institute|\bHBI\b|BuildStrong/, "hbi-pre-apprenticeship"],
  [/Path to Pro/i, "home-depot-path-to-pro"],
  [/Job Corps/i, "job-corps-construction-trades"],
  // Union sprinkler locals (669 nationally, plus metro locals like 550,
  // 696, 821). Capital F on purpose: "Sprinkler fitters" alone is a trade
  // name, not a program.
  [/Sprinkler Fitters (JATC|Local|union)|UA Sprinkler Fitters|Road Sprinkler Fitters/, "ua-sprinkler-fitter-apprenticeship"],
];

export function resolveProgramSlug(o: Pick<TrainingOption, "name" | "programSlug">): string | undefined {
  if (o.programSlug) {
    if (o.programSlug in ALIASES) return ALIASES[o.programSlug] ?? undefined;
    return o.programSlug;
  }
  for (const [re, slug] of BY_NAME) if (re.test(o.name)) return slug;
  return undefined;
}

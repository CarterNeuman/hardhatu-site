// Georgia construction pathways crosswalk + ways to pay for training.
// Powers /states/georgia/pathways. Every fact here has a source in
// GA_PATHWAY_SOURCES (or on the item itself), checked December 2026.
//
// Course names come from GaDOE's Construction cluster course standards
// (Georgia moved from 17 to 14 career clusters in 2025-26; Construction is
// now its own cluster, and Machining is no longer in it). "High demand" is
// the GOEWS 2026 statewide High Demand Career List. 4th-math credit follows
// GaDOE's CTAE+ release.
//
// DATES: GA_DATES are filtered against today's date when the page renders,
// so a passed date drops off on its own (the page revalidates daily). When
// one drops off, add next year's date once the organization posts it.

import type { SourceRef } from "@/lib/state-guides";

export type PathwayFilter = "credit" | "high-demand" | "tuition-free" | "apprenticeship";

export type NextStep = { label: string; href?: string };

export type GeorgiaPathway = {
  id: string;
  name: string;
  courses: [string, string, string];
  credit?: "Counts as Geometry" | "Counts as 4th math";
  highDemand?: string; // which jobs from the pathway are on the 2026 statewide list
  careers: string[]; // career slugs, resolved to live pages on render
  next: NextStep[];
  filters: PathwayFilter[];
  note?: string;
};

const IFOS = "Industry Fundamentals and Occupational Safety";
const INTRO = "Introduction to Construction";
const METALS = "Introduction to Metals";
const HVACR_INTRO = "Introduction to HVACR Systems";

const TCSG_FREE = "https://www.tcsg.edu/free-tuition/";
const APPRENTICE_GA = "https://www.tcsg.edu/apprentice/";

export const GA_PATHWAYS: GeorgiaPathway[] = [
  {
    id: "carpentry",
    name: "Carpentry",
    courses: [IFOS, INTRO, "Carpentry I"],
    credit: "Counts as Geometry",
    highDemand: "Carpenters",
    careers: ["carpenter", "drywall-installer"],
    next: [
      { label: "Technical college carpentry or construction programs (tuition covered for HOPE-eligible students)", href: TCSG_FREE },
      { label: "Construction Ready's free 20-day training", href: "https://constructionready.org/" },
    ],
    filters: ["credit", "high-demand", "tuition-free"],
  },
  {
    id: "electrical",
    name: "Electrical",
    courses: [IFOS, INTRO, "Electrical I"],
    credit: "Counts as 4th math",
    highDemand: "Electricians",
    careers: ["electrician", "solar-installer"],
    next: [
      { label: "Technical college electrical programs (tuition covered for HOPE-eligible students)", href: TCSG_FREE },
      { label: "Paid apprenticeship, such as the Atlanta Electrical JATC (IBEW 613)", href: "https://sites.google.com/aejatc.org/etc" },
    ],
    filters: ["credit", "high-demand", "tuition-free", "apprenticeship"],
  },
  {
    id: "plumbing",
    name: "Plumbing",
    courses: [IFOS, INTRO, "Plumbing I"],
    highDemand: "Plumbers, pipefitters and steamfitters",
    careers: ["plumber", "pipefitter", "sprinkler-fitter"],
    next: [
      { label: "Paid apprenticeship, union or open-shop: the main way in, since Georgia's plumbing licenses are built on work hours", href: APPRENTICE_GA },
      { label: "Technical college plumbing where offered (on the HOPE Career Grant list, but only a few colleges teach it)", href: "https://www.tcsg.edu/georgia-grant-offering-free-tuition-expanded/" },
    ],
    filters: ["high-demand", "tuition-free", "apprenticeship"],
  },
  {
    id: "masonry",
    name: "Masonry",
    courses: [IFOS, INTRO, "Masonry I"],
    highDemand: "Cement masons and concrete finishers (brickmasons are not on the list)",
    careers: ["mason", "concrete-worker", "tile-setter"],
    next: [
      { label: "Entry job with a masonry or concrete contractor" },
      { label: "Technical college masonry where offered (on the HOPE Career Grant list)", href: "https://www.tcsg.edu/georgia-grant-offering-free-tuition-expanded/" },
    ],
    filters: ["high-demand", "tuition-free"],
  },
  {
    id: "hvacr",
    name: "Heating, Ventilation, Air Conditioning and Refrigeration (HVACR)",
    courses: [IFOS, HVACR_INTRO, "Heating, Ventilation, Air-Conditioning, and Refrigeration"],
    credit: "Counts as 4th math",
    highDemand: "HVAC mechanics and installers",
    careers: ["hvac-technician"],
    next: [{ label: "Technical college air conditioning technology (tuition covered for HOPE-eligible students)", href: TCSG_FREE }],
    filters: ["credit", "high-demand", "tuition-free"],
  },
  {
    id: "hvacr-electrical",
    name: "HVACR Electrical",
    courses: [IFOS, HVACR_INTRO, "Low Voltage Electrical"],
    credit: "Counts as 4th math",
    highDemand: "HVAC mechanics and installers, electricians",
    careers: ["hvac-technician", "electrician"],
    next: [{ label: "Technical college air conditioning or electrical programs (tuition covered for HOPE-eligible students)", href: TCSG_FREE }],
    filters: ["credit", "high-demand", "tuition-free"],
  },
  {
    id: "sheet-metal",
    name: "Sheet Metal",
    courses: [IFOS, METALS, "Sheet Metal I"],
    credit: "Counts as 4th math",
    highDemand: "Sheet metal workers",
    careers: ["sheet-metal-worker", "hvac-technician"],
    next: [{ label: "Paid sheet metal apprenticeship, or an entry job in an HVAC duct shop", href: APPRENTICE_GA }],
    filters: ["credit", "high-demand", "apprenticeship"],
  },
  {
    id: "welding",
    name: "Welding",
    courses: [IFOS, METALS, "Welding I"],
    credit: "Counts as 4th math",
    highDemand: "Welders, cutters, solderers and brazers",
    careers: ["welder", "ironworker", "pipefitter"],
    next: [{ label: "Technical college welding and joining technology (tuition covered for HOPE-eligible students)", href: TCSG_FREE }],
    filters: ["credit", "high-demand", "tuition-free"],
  },
  {
    id: "architectural-drawing",
    name: "Architectural Drawing and Design",
    courses: ["Introduction to Drafting and Design", "Architectural Drawing and Design I", "Architectural Drawing and Design II"],
    credit: "Counts as 4th math",
    highDemand: "Architects, architectural and civil drafters",
    careers: ["cad-technician", "architect", "bim-vdc-specialist"],
    next: [
      { label: "Technical college drafting technology (tuition covered for HOPE-eligible students)", href: TCSG_FREE },
      { label: "Construction management or architecture degree (Kennesaw State, Georgia Southern, Georgia Tech)" },
    ],
    filters: ["credit", "high-demand", "tuition-free"],
  },
  {
    id: "cabinetmaking",
    name: "Fine Furniture / Cabinetmaking",
    courses: ["Fine Furniture/Cabinetmaking I", "Fine Furniture/Cabinetmaking II", "Fine Furniture/Cabinetmaking III"],
    highDemand: "Cabinetmakers and bench carpenters",
    careers: ["carpenter"],
    next: [
      { label: "Entry job in a cabinet shop or with a finish carpentry crew" },
      { label: "Technical college carpentry (tuition covered for HOPE-eligible students)", href: TCSG_FREE },
    ],
    filters: ["high-demand", "tuition-free"],
    note: "Closest jobsite career: finish carpentry.",
  },
  {
    id: "heavy-equipment",
    name: "Heavy Equipment Operations",
    courses: [IFOS, "Introduction to Heavy Equipment", "Heavy Equipment Operations I"],
    highDemand: "Operating engineers and other construction equipment operators",
    careers: ["equipment-operator"],
    next: [
      { label: "Basic Heavy Equipment Operator certificate at a technical college, such as Albany Tech", href: "https://www.albanytech.edu/college-catalog/current/programs/basic-heavy-equipment-ope" },
      { label: "Building Georgia: free training for adults 18+, heavy equipment basics included", href: "https://atlantaregional.org/news/workforce-economy/arc-launches-building-georgia-workforce-program-first-cohort-begins-may-7/" },
      { label: "Entry job with a site, utility or road contractor" },
    ],
    filters: ["high-demand"],
    note: "Offered in some districts, such as Forsyth County.",
  },
];

export const GA_FILTERS: { id: PathwayFilter | "all"; label: string }[] = [
  { id: "all", label: "All pathways" },
  { id: "credit", label: "Counts for a graduation requirement" },
  { id: "high-demand", label: "On Georgia's High Demand list" },
  { id: "tuition-free", label: "Tuition-free tech college next" },
  { id: "apprenticeship", label: "Leads to an apprenticeship" },
];

export type MoneyItem = { name: string; what: string; how: string; url: string };
export type MoneyGroup = { id: string; title: string; intro: string; items: MoneyItem[] };

export const GA_MONEY: MoneyGroup[] = [
  {
    id: "high-school",
    title: "Still in High School",
    intro: "Free ways to start college-level trade training before graduation.",
    items: [
      {
        name: "Dual Enrollment",
        what: "Georgia pays tuition, mandatory fees and books for approved college courses, up to 30 semester hours. Students in technical college trade courses can start in 10th grade.",
        how: "Apply on GAfutures before the term starts.",
        url: "https://www.gafutures.org/hope-state-aid-programs/scholarships-grants/dual-enrollment/funding-and-award-amounts/",
      },
      {
        name: "Accelerated Career Diploma + ACE Grant",
        what: "Students in grades 10-12 finish a technical college diploma or two certificates in a high-demand field, and earn their high school diploma doing it. The ACE Grant pays for the college courses.",
        how: "Ask the school counselor and the local technical college.",
        url: "https://gafutures.org/hope-state-aid-programs/scholarships-grants/ace/eligibility/",
      },
      {
        name: "Work-based learning and youth apprenticeship",
        what: "Juniors and seniors can earn course credit for a job placement tied to their pathway, often paid.",
        how: "Ask the school's work-based learning coordinator.",
        url: "https://gadoe.org/Curriculum-Instruction-and-Assessment/CTAE/Pages/Youth-Apprenticeship-Program.aspx",
      },
      {
        name: "ACE Mentor Program of Atlanta",
        what: "Free after-school program where architects, engineers and builders mentor high school teams through a design project. Active seniors can apply for its scholarships.",
        how: "Register on the ACE Mentor site; teams meet in the spring.",
        url: "https://www.acementor.org/affiliates/atlanta-ga/",
      },
    ],
  },
  {
    id: "tech-college",
    title: "At a Georgia Technical College",
    intro: "For a certificate or diploma after graduation, at any age.",
    items: [
      {
        name: "HOPE Grant + HOPE Career Grant",
        what: "Together they cover all tuition in high-demand programs, including construction, welding, air conditioning and drafting. The Career Grant adds $125 to $500 a term on top of the HOPE Grant. Students still pay fees and tools.",
        how: "Fill out the FAFSA or Georgia's GSFAPP; the college applies the grants.",
        url: TCSG_FREE,
      },
      {
        name: "Workforce Pell",
        what: "Federal aid for short, 8 to 14 week job-training programs, available in Georgia since July 1, 2026. Ask the college which construction programs qualify.",
        how: "Fill out the FAFSA.",
        url: "https://topstatefortalent.georgia.gov/node/631",
      },
    ],
  },
  {
    id: "free-training",
    title: "Free Training and Paid Apprenticeships",
    intro: "Mostly for graduates and adults. Several pay from day one.",
    items: [
      {
        name: "Construction Ready",
        what: "Free 20-day training for Georgia residents. Graduates can earn up to eight credentials, including NCCER Core and OSHA 10, and meet hiring contractors.",
        how: "Sessions run through the year in several Georgia cities.",
        url: "https://constructionready.org/",
      },
      {
        name: "Building Georgia",
        what: "Free 6 to 8 week training for adults 18 and older at Atlanta Technical College and Gwinnett Technical College: NCCER, OSHA 10, CPR and flagger certification.",
        how: "Fill out the interest form at buildingga.org.",
        url: "https://atlantaregional.org/news/workforce-economy/arc-launches-building-georgia-workforce-program-first-cohort-begins-may-7/",
      },
      {
        name: "Registered apprenticeships",
        what: "A paid job plus classes, usually at no cost to the apprentice. Apprentice Georgia lists programs, and many unions and contractor groups run their own.",
        how: "Most programs take applications once or twice a year. See the dates below.",
        url: APPRENTICE_GA,
      },
      {
        name: "WorkSource Georgia",
        what: "Federal training money for eligible adults, such as people who were laid off, are unemployed or have low income, at approved schools.",
        how: "Start at the local WorkSource office.",
        url: "https://www.tcsg.edu/worksource-georgia/resources-for-job-seekers/",
      },
    ],
  },
  {
    id: "scholarships",
    title: "Scholarships",
    intro: "Free to apply. Deadlines are in the dates below.",
    items: [
      {
        name: "Lewis Cenker Scholarship",
        what: "From the Home Builders Association of Georgia, for Georgia residents headed into home building careers, including CTAE students.",
        how: "Application on the HBAG site.",
        url: "https://www.hbag.org/lewis-cenker-scholarship",
      },
      {
        name: "NAWIC Founders' Scholarship",
        what: "For students in construction trade programs and construction degrees. Awards start at $2,000.",
        how: "Apply online, September through early March.",
        url: "https://nfsf.nawic.org/",
      },
      {
        name: "mikeroweWORKS Work Ethic Scholarship",
        what: "Helps pay for trade school, including tools. Applicants sign the S.W.E.A.T. Pledge and record a short video.",
        how: "Next application cycle not yet announced.",
        url: "https://www.mikeroweworks.org/scholarship/",
      },
      {
        name: "AGC Education and Research Foundation",
        what: "Workforce development scholarships for trade training, plus $2,500-a-year scholarships for construction degrees.",
        how: "Applications usually open each July.",
        url: "https://www.agc.org/agc-education-and-research-foundation/scholarship-program",
      },
    ],
  },
];

// Future-facing only: each date is dropped once `end` has passed. Times are
// end of day in Georgia, so a deadline stays up through its last day.
export type GaDate = { start: string; end: string; label: string; what: string; url: string };

export const GA_DATES: GaDate[] = [
  { start: "2027-03-06", end: "2027-03-06", label: "Mar 6", what: "NAWIC Founders' scholarship applications close", url: "https://nfsf.nawic.org/" },
  {
    start: "2027-03-11",
    end: "2027-03-13",
    label: "Mar 11-13",
    what: "SkillsUSA Georgia state conference, Georgia World Congress Center",
    url: "https://www.constructionequipmentguide.com/agc-georgia-announces-2026-skills-challenge-series-dates/72333",
  },
  { start: "2027-03-15", end: "2027-03-15", label: "Mar 15", what: "Lewis Cenker scholarship applications close", url: "https://www.hbag.org/lewis-cenker-scholarship" },
  { start: "2027-05-01", end: "2027-05-31", label: "May 1-31", what: "Atlanta Electrical JATC apprenticeship applications open", url: "https://sites.google.com/aejatc.org/etc" },
  { start: "2027-06-21", end: "2027-06-25", label: "Jun 21-25", what: "SkillsUSA national conference in Atlanta", url: "https://www.skillsusa.org/competitions/skillsusa-championships/" },
];

export function upcomingDates(now = new Date()): GaDate[] {
  return GA_DATES.filter((d) => new Date(`${d.end}T23:59:59-05:00`) >= now).sort((a, b) => a.start.localeCompare(b.start));
}

export const GA_PATHWAYS_CHECKED = "2026-12-04";

export const GA_PATHWAY_SOURCES: SourceRef[] = [
  {
    label: "Georgia Department of Education, CTAE Georgia Standards of Excellence: Career Cluster: Construction (course list)",
    url: "https://case.georgiastandards.org/9b9c8ca3-08b6-408c-a438-5c1d3486878b/eac5126a-29a6-4e59-8bbe-56362825a6fb/205",
  },
  { label: "Georgia Department of Education, Georgia's Career Pipeline (14 career clusters)", url: "https://gacareerpipeline.gadoe.org/" },
  { label: "Georgia Department of Education, CTAE+ construction pathways for 4th-math credit (release, via Valdosta Today)", url: "https://valdostatoday.com/?p=144068" },
  { label: "Georgia Department of Education, Construction for Geometry (July 2025)", url: "https://georgiainsights.gadoe.org/?p=3375" },
  { label: "Georgia Office of Workforce Strategy, 2026 statewide High Demand Career List", url: "https://goews.georgia.gov/document/document/high-demand-career-list-statewide-2026/download" },
  { label: "GAfutures, HOPE Career Grant award amounts", url: "https://www.gafutures.org/hope-state-aid-programs/hope-zell-miller-grants/hope-career-grant/award-amounts/" },
  { label: "Technical College System of Georgia, HOPE Career Grant construction programs (includes masonry and plumbing)", url: "https://www.tcsg.edu/georgia-grant-offering-free-tuition-expanded/" },
];

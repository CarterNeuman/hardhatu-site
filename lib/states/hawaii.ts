// Hawaii state guide. HIDDEN until launch (see HIDDEN_STATE_GUIDES in
// lib/state-guides.ts). State-neutral trade text comes from trade-base.ts;
// everything here is Hawaii-specific and sourced. This is the 50th and
// final state file in the rollout.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, UA_669, national, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "Hawaii";

const HI_CLB: SourceRef = { label: "Hawaii Contractors License Board (CLB), DCCA, specialty classifications", url: "https://cca.hawaii.gov/pvl/boards/contractor/" };
const HI_EP_BOARD: SourceRef = { label: "Hawaii Board of Electricians and Plumbers", url: "https://cca.hawaii.gov/pvl/boards/electrician/" };
const HI_EP_FAQ: SourceRef = { label: "Hawaii Board of Electricians and Plumbers, Electricians & Plumbers FAQ", url: "https://cca.hawaii.gov/pvl/files/2018/09/EP-FAQs_07-18.pdf" };
const HI_ELEVATOR: SourceRef = { label: "Hawaii Elevator Mechanics Licensing Board", url: "https://cca.hawaii.gov/pvl/boards/elevator/" };
const HI_FIRE: SourceRef = { label: "Hawaii Contractors License Board, C-20/C-20a fire protection classifications", url: "https://cca.hawaii.gov/pvl/boards/contractor/" };
const HI_NO_LICENSE: SourceRef = { label: "Hawaii CLB, who needs a contractor license", url: "https://www.housecallpro.com/licensing/general-contractor/hawaii/" };
const HI_APPRENTICE: SourceRef = { label: "Hawaii Dept. of Labor and Industrial Relations, registered construction apprenticeship programs", url: "https://labor.hawaii.gov/wdd/files/2018/04/Guide-to-Construction-Apprenticeship-Programs-2017sep.pdf" };
const HI_CAREER_CONNECTIONS: SourceRef = { label: "Hawaii Carpenters Apprenticeship & Training Fund, Career Connections", url: "https://www.hawaiinewsnow.com/2026/07/23/21-students-graduate-hawaii-carpenters-construction-internship-program/" };
const HI_PACT: SourceRef = { label: "Building Industry Association of Hawaii, Pre-Apprenticeship Construction Training (PACT)", url: "https://www.biahawaii.org/pact/" };

const hiClass = (code: string, name: string) => ({ label: `Hawaii CLB, Class ${code} ${name}`, url: HI_CLB.url } as SourceRef);
const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const hiBusinessNote =
  "CLB licenses the business; its Responsible Managing Employee has to document four years of supervisory experience and pass a trade exam plus the business-and-law exam, but the workers on the crew don't need their own CLB license.";

export const HAWAII: StateGuide = {
  locationHints: { zip3: [[967, 968]], cities: ["Honolulu", "Hilo", "Kailua", "Kahului", "Kaneohe", "Lihue", "Kapolei", "Pearl City"] },
  slug: "hawaii",
  code: "HI",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "Hawaii long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=HI",
  },
  intro:
    "A field guide to 25 construction trades in Hawaii: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 32,600 people in Hawaii, with carpenters (about 8,320) the largest trade, laborers (about 5,940) a distant second.",
    "Hawaii requires a contractor license for construction work over just $1,500 (labor and materials combined), one of the lowest thresholds of any state on this site.",
    "Electricians and plumbers are each licensed by a dedicated Board of Electricians and Plumbers, separate from the Contractors License Board that licenses every other trade's business: a real individual Journey Worker -> Supervising (master) ladder for both trades, on top of the business-level C-13 or C-37 classification.",
    "Solar installer is projected to grow 39% in Hawaii, by far the fastest of any trade on this page and no surprise given the state's rooftop-solar adoption; Hawaii also has its own dedicated solar contractor classifications (C-60, C-61 and its sub-specialties for hot water and heating/cooling systems), on top of the C-13 Electrical license that PV wiring itself still requires.",
    "Hawaii is the only state built so far with a dedicated welding contractor classification (C-56), a genuinely distinctive shape, though individual welders working as employees still need no license of their own.",
  ],
  costMarker: { label: "BIA Hawaii's PACT program", value: "$0", note: "the Building Industry Association of Hawaii's Pre-Apprenticeship Construction Training (PACT) is a tuition-free, roughly six-week program in carpentry, plumbing, HVAC, electrical and masonry, open to newcomers and career changers statewide" },
  licensingOverview:
    "Hawaii's Contractors License Board (CLB) licenses nearly every trade's business under an A (General Engineering), B (General Building) or C (Specialty) classification, roughly 42 C-classifications in all, for any construction work over $1,500 — one of the lowest licensing thresholds in the country. Electricians and plumbers are the exception: a separate Board of Electricians and Plumbers licenses each trade individually, with a real Journey Worker -> Supervising (master) ladder, on top of the C-13 or C-37 business classification a contracting company also needs. Elevator mechanics are licensed individually too, by a third dedicated board, the Elevator Mechanics Licensing Board, though with only one tier (no separate master level). Fire sprinkler work runs through the CLB's C-20/C-20a classifications plus a State Fire Council testing certification for the person responsible for system testing.",
  overtimeNote:
    "Most of these jobs pay by the hour, and federal law requires time-and-a-half for hourly workers past 40 hours in a week. Overtime is common across these trades, and the pay figures on this page leave it out, so many workers earn more than shown. How much depends on the employer, the season and the project.",
  overtimeSource: { label: "U.S. Department of Labor, overtime pay under the Fair Labor Standards Act", url: "https://www.dol.gov/agencies/whd/overtime" },
  safety: {
    note:
      "Every one of these trades has real physical risk, and the industry takes it seriously: many employers and training programs start new workers with OSHA 10 safety training. Hawaii's heat and humidity add their own hazard, with heat-illness prevention a standing safety concern for outdoor trades year-round. Falls are the leading cause of death in construction nationally, 389 of 1,034 construction deaths in 2024.",
    source: { label: "OSHA Fall Prevention Campaign (BLS 2024 data)", url: "https://www.osha.gov/stop-falls" },
  },
  business: {
    lead:
      "Owning your own shop is a real path in every one of these trades, and it's how some tradespeople earn far more than any wage on this page. It's also where the most risk lives.",
    upside: [
      "Owners set their own prices and schedules. The pay figures on this page leave out the self-employed entirely, so they say nothing about what owners earn.",
      "Hawaii's steady, high-cost construction market, especially on Oahu, means consistent demand for a well-run shop.",
      "Since CLB licenses the business rather than every worker, an experienced tradesperson who qualifies as a license's Responsible Managing Employee can start a company without every future hire needing their own state exam.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "CLB's bonding, insurance and four-year supervisory experience requirement, and the cost of shipping materials to the islands, are real upfront costs before a shop can legally bid its own jobs.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then qualify as a license's Responsible Managing Employee and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      HI_CLB,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([5940, 6430, 8, 540]),
      stateLicense: "none",
      licenseSummary: "Hawaii has no license, individual or business, specifically for construction laborers; laborers work for whatever CLB-licensed contractor employs them. It's the second-largest trade on this page.",
      licenseAgency: HI_NO_LICENSE,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships through Hawaii LiUNA locals.")],
    }),
    t("electrician", {
      outlook: ol([3400, 3750, 10, 340]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Hawaii licenses electricians through a dedicated Board of Electricians and Plumbers, separate from the Contractors License Board: a Journey Worker Electrician license (10,000 hours plus 240 hours of electrical coursework) and, above it, a Supervising Electrician license (an additional 4 years as a journeyman) that functions as the master tier. A business also needs a C-13 Electrical classification from CLB.",
      licenseSteps: [
        { title: "Electrician apprentice", detail: "Register with an approved apprenticeship program and work under a journey worker's or supervising electrician's direction while logging hours toward the 10,000 required." },
        { title: "Journey Worker Electrician", detail: "After 10,000 hours of experience and 240 hours of electrical academic coursework, pass the Board's exam. This individual license is what lets you perform electrical work on your own." },
        { title: "Supervising Electrician (master)", detail: "After at least 4 years as a licensed journey worker, pass the supervising exam. Required to direct or supervise electrical work." },
        { title: "C-13 Electrical contractor (optional, business)", detail: "Running your own electrical business needs a separate CLB C-13 classification, with a licensed electrician assigned as the business's Responsible Managing Employee." },
      ],
      licenseAgency: HI_EP_BOARD,
      training: [national("IBEW apprenticeship (Local 1186, Honolulu)", "ibew-electrician-apprenticeship", "Joint apprenticeship training for electricians through Hawaii's IBEW local.")],
    }),
    t("equipment-operator", {
      outlook: ol([1870, 1950, 4, 160]),
      stateLicense: "none",
      licenseSummary: "Hawaii has no individual operator license; excavating and grading businesses need CLB's C-17 classification, but the operators they employ need no license of their own.",
      licenseAgency: hiClass("C-17", "Excavating, Grading, and Trenching Contractor"),
      training: [national("Operating Engineers Local 3 apprenticeship", "oe-equipment-operator-apprenticeship", "Heavy equipment operator apprenticeships statewide through Operating Engineers Local 3.")],
    }),
    t("welder", {
      outlook: ol([670, 680, 2, 70]),
      stateLicense: "contractor",
      licenseSummary:
        "Hawaii is the only state built so far with a business-level classification dedicated specifically to welding, CLB's C-56 Welding Contractor. A welder working as an employee still needs no individual license; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: hiClass("C-56", "Welding Contractor"),
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([1200, 1280, 7, 110]),
      stateLicense: "contractor",
      licenseSummary:
        "Hawaii has no individual HVAC technician license; a business needs CLB's C-52 Ventilating and Air Conditioning classification. A technician handling refrigerants still needs the federal EPA Section 608 certification, separate from any state license.",
      licenseSteps: [
        { title: "No individual state license", detail: "Hawaii does not license HVAC technicians individually, unlike electricians and plumbers. A business needs CLB's C-52 classification, and anyone handling refrigerants still needs the federal EPA Section 608 certification." },
      ],
      licenseAgency: hiClass("C-52", "Ventilating and Air Conditioning Contractor"),
      training: [LEARN_ON_JOB("HVAC contractors and Hawaii community college HVAC programs")],
    }),
    t("carpenter", {
      outlook: ol([8320, 8700, 5, 640]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual carpenter license; framing businesses need CLB's C-6 Carpentry Framing classification, and finish carpentry, cabinet and millwork businesses need the separate C-5 classification. It's the largest trade on this page.",
      licenseAgency: hiClass("C-6", "Carpentry Framing Contractor"),
      businessNote: hiBusinessNote,
      training: [national("Hawaii Carpenters Apprenticeship and Training Program", "ubc-carpenters-apprenticeship", "Carpentry apprenticeships through the Hawaii Carpenters Apprenticeship & Training Fund (HCATF).")],
    }),
    t("plumber", {
      outlook: ol([2960, 3090, 5, 260]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Hawaii's plumber licensing mirrors its electrician system: the Board of Electricians and Plumbers issues an individual Journey Worker Plumber license and, above it, a Master Plumber license required to be the Responsible Managing Employee of a plumbing business. A business also needs a C-37 Plumbing classification from CLB.",
      licenseSteps: [
        { title: "Plumber apprentice", detail: "Register with an approved apprenticeship program and work under a journey worker's or master plumber's direction while logging hours." },
        { title: "Journey Worker Plumber", detail: "After the required hours of experience, pass the Board's exam. This individual license is what lets you direct and perform plumbing work on your own." },
        { title: "Master Plumber", detail: "After additional journey-level experience, pass the master exam. Required to be the Responsible Managing Employee of a C-37 plumbing business." },
        { title: "C-37 Plumbing contractor (optional, business)", detail: "Running your own plumbing business needs a separate CLB C-37 classification, with a Master Plumber assigned as the business's Responsible Managing Employee." },
      ],
      licenseAgency: HI_EP_BOARD,
      businessNote: "A plumbing business needs CLB's C-37 classification, with a Master Plumber assigned as the business's Responsible Managing Employee.",
      training: [national("UA Local 657 apprenticeship (Honolulu)", "ua-plumber-pipefitter-apprenticeship", "A five-year, 10,000-hour plumbing, refrigeration, fire-sprinkler-fitter and steamfitter-welder apprenticeship through UA Local 657.")],
      payNote: "BLS counts plumbers, pipefitters and steamfitters as one occupation, so these pay and job numbers include pipefitters.",
    }),
    t("painter", {
      outlook: ol([2550, 2650, 4, 210]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual painter license; painting businesses need CLB's C-33 Painting and Decorating classification.",
      licenseAgency: hiClass("C-33", "Painting and Decorating Contractor"),
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([800, 820, 2, 60]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual concrete finisher license; concrete businesses need a CLB specialty contractor classification matching the work.",
      licenseAgency: HI_CLB,
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([1050, 1100, 5, 80]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual drywall license; drywall businesses need CLB's C-12 Drywall classification.",
      licenseAgency: hiClass("C-12", "Drywall Contractor"),
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      stateLicense: "worker-certification",
      licenseSummary:
        "Hawaii licenses elevator mechanics individually through a dedicated Elevator Mechanics Licensing Board, separate from both CLB and the Board of Electricians and Plumbers: a single Elevator Mechanic tier, no master level above it, reached after at least 4 years as a registered apprentice and passing the board's exam. A business separately needs CLB's C-16 Elevator classification.",
      licenseSteps: [
        { title: "Apprentice elevator mechanic", detail: "Register with the Elevator Mechanics Licensing Board and complete at least 2 years of supervised work experience, or up to 2 consecutive temporary permits, under a licensed mechanic." },
        { title: "Elevator Mechanic", detail: "After at least 4 years of supervised training, pass the board's exam. This single-tier individual license, with no master level above it, is what lets you work independently." },
        { title: "Elevator contractor (optional, business)", detail: "Running your own elevator business needs a separate CLB C-16 classification." },
      ],
      licenseAgency: HI_ELEVATOR,
      training: [national("NEIEP apprenticeship (International Union of Elevator Constructors)", "neiep-elevator-apprenticeship", "Elevator mechanic apprenticeship through Hawaii's IUEC local.")],
      payNote: "O*NET doesn't publish a Hawaii-specific outlook figure for elevator technicians, likely because the trade is too small in the state for a separate estimate.",
    }),
    t("flooring-installer", {
      outlook: ol([420, 470, 12, 30]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual flooring license; flooring businesses need CLB's C-21 Flooring classification (carpet-specific work has its own narrower C-7 classification).",
      licenseAgency: hiClass("C-21", "Flooring Contractor"),
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([400, 410, 5, 30]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual glazier license; glazing businesses need CLB's C-22 Glazing and Tinting classification.",
      licenseAgency: hiClass("C-22", "Glazing and Tinting Contractor"),
      businessNote: hiBusinessNote,
      training: [national("Glaziers union apprenticeship", "iupat-glaziers-apprenticeship", "Glazier apprenticeships through Hawaii IUPAT glaziers locals.")],
    }),
    t("insulation-installer", {
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual insulation license; insulation businesses need a CLB specialty contractor classification matching the work.",
      licenseAgency: HI_CLB,
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
      payNote: "O*NET doesn't publish a Hawaii-specific outlook figure for insulation installers, likely because the trade is too small in the state for a separate estimate.",
    }),
    t("ironworker", {
      outlook: ol([90, 90, 7, 10]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual ironworker license; reinforcing steel businesses need CLB's C-41 Reinforcing Steel classification.",
      licenseAgency: hiClass("C-41", "Reinforcing Steel Contractor"),
      businessNote: hiBusinessNote,
      training: [national("Ironworkers union apprenticeship", "iron-workers-apprenticeship", "Structural and reinforcing ironworker apprenticeships through Hawaii ironworkers locals.")],
    }),
    t("mason", {
      outlook: ol([70, 70, 1, 0]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual mason license; masonry businesses need CLB's C-31 Masonry classification. It's the smallest trade on this page with its own outlook data.",
      licenseAgency: hiClass("C-31", "Masonry Contractor"),
      businessNote: hiBusinessNote,
      training: [national("Bricklayers union (BAC) apprenticeship", "bac-bricklayers-apprenticeship", "Masonry apprenticeships through Hawaii BAC locals.")],
    }),
    t("millwright", {
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no classification dedicated to millwrights; industrial-machinery installation generally gets covered under CLB's A General Engineering classification or whichever specialty classification matches the equipment involved.",
      licenseAgency: HI_CLB,
      businessNote: hiBusinessNote,
      training: [national("Millwrights union apprenticeship", "ubc-millwright-apprenticeship", "Millwright apprenticeships through Hawaii carpenters and millwrights locals.")],
      payNote: "O*NET doesn't publish a Hawaii-specific outlook figure for millwrights, likely because the trade is too small in the state for a separate estimate.",
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary: "Hawaii's C-37 Plumbing classification has an unusually broad scope that already covers much pipefitting work (vacuum, air and medical gas piping, sewer and drain lines, fire-sprinkler piping when supervised, and more), so pipefitting businesses typically operate under C-37 or one of its lettered sub-specialties rather than a separate pipefitter classification.",
      licenseAgency: hiClass("C-37", "Plumbing Contractor"),
      businessNote: hiBusinessNote,
      training: [national("UA Local 657 apprenticeship (Honolulu)", "ua-plumber-pipefitter-apprenticeship", "A five-year, 10,000-hour plumbing, refrigeration, fire-sprinkler-fitter and steamfitter-welder apprenticeship through UA Local 657.")],
      payNote: "Hawaii's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      outlook: ol([80, 90, 4, 10]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual plasterer license; plastering businesses need CLB's C-36 Plastering classification (a separate C-36a classification covers lathing specifically).",
      licenseAgency: hiClass("C-36", "Plastering Contractor"),
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Plastering and stucco contractors")],
    }),
    t("roofer", {
      outlook: ol([1220, 1300, 7, 90]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual roofer license; roofing businesses need CLB's C-42 Roofing classification.",
      licenseAgency: hiClass("C-42", "Roofing Contractor"),
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([490, 500, 1, 40]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual sheet metal license; sheet metal businesses need CLB's C-44 Sheet Metal classification.",
      licenseAgency: hiClass("C-44", "Sheet Metal Contractor"),
      businessNote: hiBusinessNote,
      training: [national("Sheet Metal Workers (SMART) apprenticeship", "smart-sheet-metal-apprenticeship", "Sheet metal worker apprenticeships through Hawaii SMART locals.")],
    }),
    t("solar-installer", {
      outlook: ol([370, 510, 39, 50]),
      stateLicense: "contractor",
      licenseSummary:
        "Solar PV installation in Hawaii still needs a C-13 Electrical classification for anything beyond low-voltage DC wiring, which already includes the scope of CLB's dedicated C-60 Solar Power Systems classification. Hawaii also has a separate, broader C-61 Solar Energy Systems classification (held automatically by any A General Engineering contractor) plus narrower C-61a (solar hot water) and C-61b (solar heating and cooling) sub-specialties. At 39% growth, it's by far the fastest-growing trade on this page, unsurprising given Hawaii's rooftop-solar adoption.",
      licenseSteps: [
        { title: "Certified electrician (Journey Worker or Supervising)", detail: "PV wiring beyond low-voltage DC still needs a certified electrician, under the Board of Electricians and Plumbers' standard ladder." },
        { title: "C-13 Electrical contractor, or C-60/C-61 family (business, optional)", detail: "A business can hold the C-13 Electrical classification (which already covers C-60 Solar Power Systems scope), the broader C-61 Solar Energy Systems classification, or a narrower C-61a/C-61b sub-specialty for solar water heating or heating/cooling systems." },
      ],
      licenseAgency: hiClass("C-61", "Solar Energy Systems Contractor"),
      training: [LEARN_ON_JOB("Solar installation contractors")],
    }),
    t("sprinkler-fitter", {
      stateLicense: "contractor",
      licenseSummary:
        "Fire sprinkler work in Hawaii runs through two parallel CLB classifications, C-20 Fire Protection and C-20a Fire Repressant Systems, plus a State Fire Council Systems Tester Certification for the individual responsible for testing installed systems. No standalone individual \"fitter\" license beyond that testing certification was confirmed; most hands-on fitters train through a union apprenticeship.",
      licenseSteps: [
        { title: "No standalone individual fitter license confirmed", detail: "Most hands-on fire sprinkler fitters train through a union apprenticeship rather than a separate state fitter license." },
        { title: "State Fire Council Systems Tester Certification", detail: "Required for the individual responsible for testing an installed fire protection system." },
        { title: "Fire protection contractor (business)", detail: "Running a fire sprinkler business needs CLB's C-20 Fire Protection or C-20a Fire Repressant Systems classification." },
      ],
      licenseAgency: HI_FIRE,
      businessNote: "A fire sprinkler business needs CLB's C-20 Fire Protection or C-20a Fire Repressant Systems classification.",
      training: [UA_669],
      payNote: "Hawaii's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      outlook: ol([740, 820, 11, 60]),
      stateLicense: "contractor",
      licenseSummary: "Hawaii has no individual tile setter license; tile businesses need CLB's C-51 Tile classification.",
      licenseAgency: hiClass("C-51", "Tile Contractor"),
      businessNote: hiBusinessNote,
      training: [LEARN_ON_JOB("Tile contractors")],
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: "Hawaii has an individual classification dedicated to waterproofing, CLB's C-55 Waterproofing classification, one of the few states built so far with a standalone code for this trade rather than folding it into roofing.",
      licenseAgency: hiClass("C-55", "Waterproofing Contractor"),
      businessNote: hiBusinessNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in Hawaii or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "Hawaii Carpenters Career Connections",
      detail: "A paid summer internship and training program for high school juniors, seniors and recent graduates, run by the Hawaii Carpenters Apprenticeship & Training Fund in partnership with the state Dept. of Education, now active at 26 public high schools across six islands.",
      source: HI_CAREER_CONNECTIONS,
    },
  ],
  adults: [
    {
      title: "Hawaii registered construction apprenticeships",
      detail: "Hawaii's Dept. of Labor and Industrial Relations registers and oversees apprenticeship programs across the trades statewide; apprentices earn wages from day one toward a state-registered credential, with no tuition debt.",
      source: HI_APPRENTICE,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, Hawaii statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "Hawaii long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=HI" },
    HI_CLB,
    HI_EP_BOARD,
    HI_EP_FAQ,
    HI_ELEVATOR,
    HI_FIRE,
    HI_APPRENTICE,
    HI_CAREER_CONNECTIONS,
    HI_PACT,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

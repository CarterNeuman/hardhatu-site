// Washington state guide (published).
// State-neutral trade text comes from trade-base.ts; everything here is Washington-specific and sourced.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, UA_669, national, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "Washington";

const WA_LNI: SourceRef = { label: "Washington Department of Labor & Industries (L&I), contractor registration", url: "https://lni.wa.gov/licensing-permits/contractors/" };
const WA_LNI_ELEC: SourceRef = { label: "Washington L&I, electrician certification", url: "https://lni.wa.gov/licensing-permits/electrical/electrical-licensing-exams-education/electrician" };
const WA_LNI_PLUMB: SourceRef = { label: "Washington L&I, plumber certification", url: "https://lni.wa.gov/licensing-permits/plumbing/plumber-certification/" };
const WA_LNI_ELEVATOR: SourceRef = { label: "Washington L&I, elevator mechanic license", url: "https://lni.wa.gov/licensing-permits/elevators/mechanics-helpers/" };
const WA_SFM_SPRINKLER: SourceRef = { label: "Washington State Patrol, Fire Protection Bureau, fire protection contractor licensing", url: "https://wsp.wa.gov/fire/fire-protection-licensing/" };
const WA_NO_LICENSE: SourceRef = { label: "Washington L&I, who needs to register as a contractor", url: "https://lni.wa.gov/licensing-permits/contractors/register-as-a-contractor/" };
const WA_APPRENTICE: SourceRef = { label: "Washington L&I, Apprenticeship Section", url: "https://www.lni.wa.gov/licensing-permits/apprenticeship/become-apprentice/" };
const WA_CTE: SourceRef = { label: "Washington Office of Superintendent of Public Instruction, Career and Technical Education", url: "https://ospi.k12.wa.us/student-success/career-technical-education-cte" };
const WA_COLLEGE_GRANT: SourceRef = { label: "Washington College Grant", url: "https://wsac.wa.gov/wcg" };

const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const waContractorSummary = (trade_: string, specialty: string) =>
  `Washington has no individual ${trade_} license; the business registers with L&I under a ${specialty} specialty, bonded and insured, with no trade exam for most of the 63 specialties L&I recognizes.`;
const waContractorNote = "L&I's generic contractor registration has no trade exam for most specialties; the real gate is the bond and insurance, not a test.";

export const WASHINGTON: StateGuide = {
  locationHints: { zip3: [[980, 994]], cities: ["Seattle", "Spokane", "Tacoma", "Vancouver", "Bellevue", "Everett", "Olympia", "Kent"] },
  slug: "washington",
  code: "WA",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "Washington long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=WA",
  },
  intro:
    "A field guide to 25 construction trades in Washington: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 210,000 people in Washington, with laborers (about 49,630) the largest trade on this page, ahead of even carpenters (about 43,810).",
    "A single agency, the Department of Labor & Industries (L&I), handles nearly all construction licensing in Washington. Most trades just need a generic contractor registration under one of L&I's 63 specialty codes, with no trade exam. But electricians, plumbers and elevator mechanics also need a genuine individual L&I certification on top of that, with a real exam for each.",
    "Washington's electrician ladder is a real two-tier system: General Journey Level Electrician, then Master Electrician, administered entirely by L&I.",
    "Fire sprinkler fitting is licensed by two separate agencies here: the Washington State Patrol's Fire Protection Bureau licenses the business (several levels, depending on project size) and certifies individual fitters, on top of baseline L&I contractor registration.",
    "Unlike California, Washington has no dedicated solar contractor license; solar PV work runs through the Electrical Contractor License with a specific renewable-energy specialty, and solar is still this page's fastest-growing trade in the state at 30% projected growth. Several other trades here are shrinking rather than growing, including painter, drywall installer and roofer, a different pattern than in California or Oregon.",
  ],
  costMarker: { label: "Washington College Grant", value: "$0", note: "the Washington College Grant covers some or all tuition at a Washington community or technical college, including certificate programs in these trades, for state residents whose family income falls under set thresholds; students apply through the FAFSA or the state's WASFA, and as a grant it never has to be repaid" },
  licensingOverview:
    "Washington centralizes almost all construction licensing in one agency, the Department of Labor & Industries (L&I), but splits what that agency requires by trade. Most trades just need a generic contractor registration under one of L&I's 63 specialty codes (RCW 18.27), bonded and insured, with no trade exam. Three trades are the exception, each needing a genuine individual L&I certification in addition to that business-level registration: electricians (a two-tier General Journey Level then Master Electrician ladder), plumbers (a single Journey Level tier, no master above it) and elevator mechanics (nine numbered license categories covering general and specialty work). Fire sprinkler fitting is licensed by a different agency entirely, the Washington State Patrol's Fire Protection Bureau, which issues both a multi-level business license and individual fitter certifications, on top of baseline L&I contractor registration.",
  overtimeNote:
    "Most of these jobs pay by the hour, and federal law requires time-and-a-half for hourly workers past 40 hours in a week. Overtime is common across these trades, and the pay figures on this page leave it out, so many workers earn more than shown. How much depends on the employer, the season and the project.",
  overtimeSource: { label: "U.S. Department of Labor, overtime pay under the Fair Labor Standards Act", url: "https://www.dol.gov/agencies/whd/overtime" },
  safety: {
    note:
      "Every one of these trades has real physical risk, and the industry takes it seriously: many employers and training programs start new workers with OSHA 10 safety training, and Washington's own WISHA program enforces fall protection at 6 feet on most construction sites. Falls are the leading cause of death in construction nationally, 389 of 1,034 construction deaths in 2024.",
    source: { label: "Washington L&I, WISHA fall protection rules; OSHA Fall Prevention Campaign (BLS 2024 data)", url: "https://www.osha.gov/stop-falls" },
  },
  business: {
    lead:
      "Owning your own shop is a real path in every one of these trades, and it's how some tradespeople earn far more than any wage on this page. It's also where the most risk lives.",
    upside: [
      "Owners set their own prices and schedules. The pay figures on this page leave out the self-employed entirely, so they say nothing about what owners earn.",
      "L&I's generic contractor registration has no trade exam for most specialties, which lowers the barrier to starting a small shop compared to states that test every contractor.",
      "Washington's fast-growing Puget Sound region means steady construction demand for a well-run shop.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "L&I's bond and insurance requirements, and for electricians, plumbers and elevator mechanics, the added individual certification exams, are real upfront costs before a shop can legally bid its own jobs.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then register with L&I (or pass the relevant individual certification exam) and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      WA_LNI,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([49630, 53450, 8, 4790]),
      stateLicense: "none",
      licenseSummary: "Washington has no license, individual or business, specifically for construction laborers; laborers work for whatever L&I-registered contractor employs them. It's the largest trade on this page.",
      licenseAgency: WA_NO_LICENSE,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships through Washington LiUNA locals.")],
    }),
    t("electrician", {
      outlook: ol([24640, 26240, 7, 2490]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Washington licenses electricians individually through L&I: General Journey Level Electrician (01), then Master Electrician, a two-tier ladder where each certificate replaces the one before. Since July 1, 2023 the way into (01) is a state-registered electrical apprenticeship. The business separately needs an Electrical Contractor license.",
      licenseSteps: [
        { title: "Registered electrical apprenticeship", detail: "Join a state-registered (01) electrical apprenticeship and get an L&I electrical training certificate. Washington moved to an apprenticeship-only path to (01) on July 1, 2023; logging trainee hours outside an apprenticeship was allowed only for trainees with experience from before that date, and only until July 1, 2026." },
        { title: "General Journey Level Electrician (01)", detail: "Finish the apprenticeship's work and classroom requirements, then pass L&I's (01) exam. Narrower specialty certificates, such as residential, have their own requirements. This individual certification is what lets you perform electrical work on your own." },
        { title: "Master Electrician", detail: "After at least four years working as a certified (01) electrician, pass L&I's master exam. This certification replaces the journey-level certificate and qualifies you to be the administrator an electrical contracting business must name." },
        { title: "Electrical contractor (optional, business)", detail: "Running your own electrical business needs a separate L&I Electrical Contractor license, and the business must name an administrator who holds a master electrician or electrical administrator certificate." },
      ],
      licenseAgency: WA_LNI_ELEC,
      training: [national("IBEW apprenticeship (Local 46, Seattle / Local 76, Vancouver)", "ibew-electrician-apprenticeship", "Joint apprenticeship training for electricians through Washington IBEW locals.")],
    }),
    t("equipment-operator", {
      outlook: ol([9600, 10330, 8, 950]),
      stateLicense: "none",
      licenseSummary: "Washington has no individual operator license; equipment operators work for whatever L&I-registered contractor employs them.",
      licenseAgency: WA_NO_LICENSE,
      training: [national("Operating Engineers Local 302 apprenticeship", "oe-equipment-operator-apprenticeship", "Heavy equipment operator apprenticeships statewide through Operating Engineers Local 302.")],
    }),
    t("welder", {
      outlook: ol([8440, 8600, 2, 860]),
      stateLicense: "none",
      licenseSummary: "Washington has no license for welders; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: WA_NO_LICENSE,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([8570, 9480, 11, 930]),
      stateLicense: "contractor",
      licenseSummary:
        "Washington has no individual HVAC technician certification; a business registers with L&I under the HVAC/Refrigeration specialty code. A technician handling refrigerants still needs the federal EPA Section 608 certification, separate from any state registration.",
      licenseSteps: [
        { title: "No individual state license", detail: "Washington does not license HVAC technicians individually, unlike electricians and plumbers. A business registers with L&I under the HVAC/Refrigeration specialty code, and anyone handling refrigerants still needs the federal EPA Section 608 certification." },
      ],
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("HVAC contractors and Washington technical college HVAC programs")],
    }),
    t("carpenter", {
      outlook: ol([43810, 44670, 2, 3280]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("carpenter", "Carpentry") + " It's the second-largest trade on this page, just behind laborers.",
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [national("Carpenters union apprenticeship", "ubc-carpenters-apprenticeship", "Carpentry apprenticeships through the Pacific Northwest Regional Council of Carpenters.")],
    }),
    t("plumber", {
      outlook: ol([11680, 12360, 6, 1110]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Washington licenses plumbers individually through L&I: a single Journey Level Plumber (PL01) tier, with no master tier above it, unlike electricians. The business needs a separate Licensed Plumbing Contractor registration, which must name a certified \"designated plumber.\"",
      licenseSteps: [
        { title: "Plumber trainee", detail: "Register with L&I as a trainee and work under a certified journey-level plumber's direct supervision while logging hours." },
        { title: "Journey Level Plumber (PL01)", detail: "After the required hours, pass L&I's journey-level exam. Unlike electricians, there is no separate master tier above this." },
        { title: "Licensed Plumbing Contractor (optional, business)", detail: "Running your own plumbing business needs a separate L&I registration, which requires naming a certified journey-level plumber as the business's designated plumber." },
      ],
      licenseAgency: WA_LNI_PLUMB,
      businessNote: "A plumbing business needs L&I's Licensed Plumbing Contractor registration, which requires naming a certified journey-level plumber as the business's designated plumber.",
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Washington UA locals.")],
      payNote: "BLS counts plumbers, pipefitters and steamfitters as one occupation, so these pay and job numbers include pipefitters.",
    }),
    t("painter", {
      outlook: ol([18620, 18110, -3, 1290]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("painter", "Painting/Decorating") + " It's one of several trades in Washington projected to shrink rather than grow over the next decade.",
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([5370, 5320, -1, 340]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("concrete worker", "Cement/Concrete"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([5980, 5750, -4, 350]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("drywall installer", "Drywall"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      outlook: ol([390, 420, 7, 40]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Washington licenses elevator mechanics individually through L&I across ten numbered license categories: Category 01 is the general license, 02 through 08 cover specialty and limited scopes, 09 is temporary and 10 is for emergency callouts. The business separately needs an Elevator Contractor license, layered on top of baseline contractor registration.",
      licenseSteps: [
        { title: "Elevator apprentice", detail: "Register with L&I and complete a registered elevator mechanic apprenticeship, typically 6,000 hours." },
        { title: "Elevator Mechanic, Category 01 (general) or a specialty category (02-08)", detail: "Pass L&I's exam for the general license or a narrower specialty (such as limited to a single manufacturer's equipment). Graduates of a Washington-registered elevator apprenticeship are licensed without the exam." },
        { title: "Elevator contractor (optional, business)", detail: "Running your own elevator business needs a separate L&I Elevator Contractor license, layered on top of standard contractor registration." },
      ],
      licenseAgency: WA_LNI_ELEVATOR,
      training: [national("NEIEP apprenticeship (International Union of Elevator Constructors)", "neiep-elevator-apprenticeship", "Elevator mechanic apprenticeship through Washington's IUEC local.")],
    }),
    t("flooring-installer", {
      outlook: ol([380, 360, -4, 20]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("flooring installer", "Flooring"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([2150, 2090, -3, 150]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("glazier", "Glazing"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [national("Glaziers union apprenticeship", "iupat-glaziers-apprenticeship", "Glazier apprenticeships through Washington IUPAT glaziers locals.")],
    }),
    t("insulation-installer", {
      outlook: ol([1090, 1050, -4, 80]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("insulation installer", "Insulation"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
    }),
    t("ironworker", {
      outlook: ol([1720, 1690, -2, 130]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("ironworker", "Steel/Rebar"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [national("Ironworkers union apprenticeship", "iron-workers-apprenticeship", "Structural and reinforcing ironworker apprenticeships through Washington ironworkers locals.")],
    }),
    t("mason", {
      outlook: ol([2090, 2010, -4, 130]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("mason", "Masonry"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [national("Bricklayers union (BAC) apprenticeship", "bac-bricklayers-apprenticeship", "Masonry apprenticeships through Washington BAC locals.")],
    }),
    t("millwright", {
      outlook: ol([1540, 1530, -1, 130]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("millwright", "Millwright"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [national("Millwrights union apprenticeship", "ubc-millwright-apprenticeship", "Millwright apprenticeships through Washington carpenters and millwrights locals.")],
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary: "Washington has no license specifically for pipefitters outside the plumbing system; industrial and commercial pipefitting businesses register with L&I under a Pipefitting specialty code.",
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Washington UA locals.")],
      payNote: "Washington's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      outlook: ol([370, 370, 1, 30]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("plasterer", "Plastering"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Plastering and stucco contractors")],
    }),
    t("roofer", {
      outlook: ol([7100, 6960, -2, 450]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("roofer", "Roofing"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([4360, 4350, 0, 350]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("sheet metal worker", "Sheet Metal"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [national("Sheet Metal Workers (SMART) apprenticeship", "smart-sheet-metal-apprenticeship", "Sheet metal worker apprenticeships through Washington SMART locals.")],
    }),
    t("solar-installer", {
      outlook: ol([270, 350, 30, 40]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Washington has no license dedicated to solar, unlike California's C-46 classification. Solar PV installation runs through the Electrical Contractor License with a \"07 Renewable Energy\" specialty sub-designation, plus a certified electrician for the electrical connections; NABCEP certification is valued by employers but, per L&I, is not a substitute for state licensing. At 30% growth, it's still the fastest-growing trade on this page.",
      licenseSteps: [
        { title: "Certified electrician (General Journey Level or Master)", detail: "Solar PV installation still needs a certified electrician for the electrical connections, under L&I's standard electrician certification ladder." },
        { title: "Electrical Contractor License, \"07 Renewable Energy\" specialty (optional, business)", detail: "Running a solar installation business needs this specialty designation added to a standard L&I Electrical Contractor License, not a separate solar-only license." },
      ],
      licenseAgency: WA_LNI_ELEC,
      training: [LEARN_ON_JOB("Solar installation contractors")],
    }),
    t("sprinkler-fitter", {
      stateLicense: "worker-certification",
      licenseSummary:
        "Fire sprinkler work in Washington is licensed by the State Patrol's Fire Protection Bureau rather than L&I alone: a business needs both baseline L&I contractor registration and a Fire Protection Bureau business license (Level 1, Level 2, Level U or Specialized I&T, depending on project scope), and individual fitters hold their own Journey-level, Residential-level or Trainee-level certification.",
      licenseSteps: [
        { title: "Trainee-level sprinkler fitter", detail: "Register with the Fire Protection Bureau and work under a Journey-level fitter's supervision." },
        { title: "Residential-level or Journey-level sprinkler fitter", detail: "Pass the Fire Protection Bureau's exam for Residential-level (one- and two-family systems) or the broader Journey-level certification (commercial and multi-family systems)." },
        { title: "Fire protection contractor (business)", detail: "Running a fire sprinkler business needs both baseline L&I contractor registration and a Fire Protection Bureau business license at the level matching the work (Level 1 and 2 for most new construction, Level U for underground mains, Specialized I&T for inspection and testing)." },
      ],
      licenseAgency: WA_SFM_SPRINKLER,
      businessNote: "Running a fire sprinkler business needs both L&I contractor registration and a State Patrol Fire Protection Bureau business license at the level matching the work.",
      training: [UA_669],
      payNote: "Washington's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      outlook: ol([1780, 1700, -4, 100]),
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("tile setter", "Tile"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      training: [LEARN_ON_JOB("Tile contractors")],
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: waContractorSummary("waterproofing installer", "Waterproofing"),
      licenseAgency: WA_LNI,
      businessNote: waContractorNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in Washington or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "Career and Technical Education (CTE)",
      detail: "Washington funds CTE programs, including construction trades pathways, in high schools statewide, often paired with Running Start or other dual-credit agreements so students can earn college credit toward a trades certificate before graduating.",
      source: WA_CTE,
    },
  ],
  adults: [
    {
      title: "L&I Apprenticeship Section",
      detail: "Washington's Department of Labor & Industries registers and oversees apprenticeship programs across the trades statewide; apprentices earn wages from day one toward a state-registered credential, with no tuition debt.",
      source: WA_APPRENTICE,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, Washington statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "Washington long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=WA" },
    WA_LNI,
    WA_LNI_ELEC,
    WA_LNI_PLUMB,
    WA_LNI_ELEVATOR,
    WA_SFM_SPRINKLER,
    WA_APPRENTICE,
    WA_CTE,
    WA_COLLEGE_GRANT,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

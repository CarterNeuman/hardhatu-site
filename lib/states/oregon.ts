// Oregon state guide. HIDDEN until launch (see HIDDEN_STATE_GUIDES in
// lib/state-guides.ts). State-neutral trade text comes from trade-base.ts;
// everything here is Oregon-specific and sourced.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, UA_669, national, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "Oregon";

const OR_CCB: SourceRef = { label: "Oregon Construction Contractors Board (CCB), licensing", url: "https://www.oregon.gov/ccb/pages/ccb%20license.aspx" };
const OR_BCD: SourceRef = { label: "Oregon Building Codes Division (BCD), individual and contractor licenses", url: "https://www.oregon.gov/bcd/licensing/pages/index.aspx" };
const OR_BCD_ELEC: SourceRef = { label: "Oregon BCD, electrical individual licenses", url: "https://www.oregon.gov/bcd/licensing/Pages/electrical-apply.aspx" };
const OR_BCD_PLUMB: SourceRef = { label: "Oregon BCD, journeyman plumber license", url: "https://www.oregon.gov/bcd/licensing/pages/plumbing-apply.aspx" };
const OR_BCD_ELEVATOR: SourceRef = { label: "Oregon BCD, elevator individual licenses", url: "https://www.oregon.gov/bcd/licensing/pages/elevator-apply.aspx" };
const OR_OSFM_SPRINKLER: SourceRef = { label: "Oregon State Fire Marshal, Fire Protection System License", url: "https://www.oregon.gov/osfm/" };
const OR_NO_LICENSE: SourceRef = { label: "Oregon CCB, who needs a contractor license", url: "https://www.oregon.gov/ccb/pages/licensing.aspx" };
const OR_BOLI_APPRENTICE: SourceRef = { label: "Oregon Bureau of Labor and Industries, Apprenticeship and Training Division", url: "https://www.oregon.gov/boli/apprenticeship/" };
const OR_CTE: SourceRef = { label: "Oregon Department of Education, Career and Technical Education", url: "https://www.oregon.gov/ode/students-and-family/CTE/Pages/default.aspx" };
const OR_OSAC: SourceRef = { label: "Oregon Student Access Commission, Oregon Promise", url: "https://oregonstudentaid.gov/oregon-promise.aspx" };

const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const orCcbSummary = (trade_: string, endorsement: string) =>
  `Oregon has no individual ${trade_} license; the business needs a CCB registration with a ${endorsement} endorsement, and almost all paid construction work in Oregon needs CCB registration, with no dollar threshold.`;
const orCcbNote = "CCB registration has no trade exam and no experience requirement for most residential work; the real gate is the bond and insurance, not a test.";

export const OREGON: StateGuide = {
  locationHints: { zip3: [[970, 979]], cities: ["Portland", "Salem", "Eugene", "Gresham", "Hillsboro", "Bend", "Medford", "Beaverton"] },
  slug: "oregon",
  code: "OR",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "Oregon long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=OR",
  },
  intro:
    "A field guide to 25 construction trades in Oregon: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 95,000 people in Oregon, with carpenters (about 21,940) the largest trade and laborers (about 16,370) the second-largest.",
    "Oregon splits licensing across three agencies. The Construction Contractors Board (CCB) registers almost every construction business, with no dollar threshold and no trade exam for most residential work. But electrical, plumbing, HVAC and elevator work are carved out entirely: the Building Codes Division (BCD) licenses those trades individually and at the business level, with real journeyman exams. Fire sprinkler work needs licenses from both CCB and the State Fire Marshal.",
    "Oregon's electrician ladder runs General Journeyman Electrician through General Supervising Electrician, a genuine individual two-tier system, administered by BCD rather than CCB.",
    "Solar installer is projected to grow 34% in Oregon, by far the fastest of any trade on this page, and Oregon licenses solar PV work through its own Limited Renewable Energy Technician credential, a narrower alternative to a full electrician license.",
    "O*NET doesn't publish separate Oregon outlook data for elevator technicians; this page notes that rather than guessing at a number.",
  ],
  costMarker: { label: "Oregon Promise", value: "$0", note: "Oregon Promise is a state grant that can cover most or all of the remaining tuition at any Oregon community college for recent high school graduates (and GED recipients) who meet income and GPA requirements, which covers many of the certificate programs that lead into these trades" },
  licensingOverview:
    "Oregon splits construction licensing three ways. Nearly all paid construction work needs registration with the Construction Contractors Board (CCB) under a residential or commercial endorsement matching the trade, with no dollar threshold and, for most residential endorsements, no trade exam. But electrical, plumbing, HVAC/refrigeration, boiler and elevator work are carved out of CCB entirely and licensed by the Building Codes Division (BCD) instead, which issues both individual worker licenses (general journeyman electrician, journeyman plumber, limited energy technician) and the matching business license for each of those trades. A third agency, the Oregon State Fire Marshal (OSFM), separately licenses fire sprinkler work on top of a CCB specialty endorsement. The result: most trades on this page need one CCB business registration, but electrician, plumber, HVAC, elevator and sprinkler fitter each run through a different, more specific system.",
  overtimeNote:
    "Most of these jobs pay by the hour, and federal law requires time-and-a-half for hourly workers past 40 hours in a week. Overtime is common across these trades, and the pay figures on this page leave it out, so many workers earn more than shown. How much depends on the employer, the season and the project.",
  overtimeSource: { label: "U.S. Department of Labor, overtime pay under the Fair Labor Standards Act", url: "https://www.dol.gov/agencies/whd/overtime" },
  safety: {
    note:
      "Every one of these trades has real physical risk, and the industry takes it seriously: many employers and training programs start new workers with OSHA 10 safety training, and Oregon OSHA requires fall protection at 6 feet on most construction sites. Falls are the leading cause of death in construction nationally, 389 of 1,034 construction deaths in 2024. Oregon's wet winters add their own hazard: ladders, roofs and scaffolds are slicker for a good part of the year.",
    source: { label: "OSHA Fall Prevention Campaign (BLS 2024 data)", url: "https://www.osha.gov/stop-falls" },
  },
  business: {
    lead:
      "Owning your own shop is a real path in every one of these trades, and it's how some tradespeople earn far more than any wage on this page. It's also where the most risk lives.",
    upside: [
      "Owners set their own prices and schedules. The pay figures on this page leave out the self-employed entirely, so they say nothing about what owners earn.",
      "Oregon's CCB registration has no trade exam for most residential work, which lowers the barrier to starting a small shop compared to states that test every contractor.",
      "Steady demand around the Portland metro and the state's other growing cities means construction work for a well-run shop.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "CCB's bond and insurance requirements, and for the carved-out trades, BCD's journeyman exams, are real upfront costs before a shop can legally bid its own jobs.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then register with CCB (or pass the relevant BCD exam) and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      OR_CCB,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([16370, 18560, 13, 1590]),
      stateLicense: "none",
      licenseSummary: "Oregon has no license, individual or business, specifically for construction laborers; laborers work for whatever CCB-registered contractor employs them. It's the second-largest trade on this page.",
      licenseAgency: OR_NO_LICENSE,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships through Oregon LiUNA locals.")],
    }),
    t("electrician", {
      outlook: ol([10810, 12120, 12, 1110]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Oregon licenses electricians individually through the Building Codes Division (BCD), not CCB: General Journeyman Electrician, then General Supervising Electrician, a genuine two-tier ladder with an exam at each step. A separate BCD electrical contractor license covers the business.",
      licenseSteps: [
        { title: "Electrical apprentice", detail: "Register as an apprentice and work under a licensed journeyman while completing related classroom training." },
        { title: "General Journeyman Electrician (J)", detail: "After the required apprenticeship hours, pass BCD's journeyman exam. This is the individual license that lets you perform electrical work on your own." },
        { title: "General Supervising Electrician (S)", detail: "After 8,000 hours as a journeyman, pass BCD's supervising exam. A supervising electrician is the only person authorized to direct, supervise or sign permits for an electrical contractor's work." },
        { title: "Electrical contractor (optional, business)", detail: "Running your own electrical business needs a separate BCD electrical contractor license, which requires employing a licensed supervising electrician or journeyman as the signing supervisor." },
      ],
      licenseAgency: OR_BCD_ELEC,
      training: [national("IBEW apprenticeship (Local 48, Portland / Local 280, Salem)", "ibew-electrician-apprenticeship", "Joint apprenticeship training for electricians through Oregon IBEW locals.")],
    }),
    t("equipment-operator", {
      outlook: ol([5650, 6070, 7, 510]),
      stateLicense: "none",
      licenseSummary: "Oregon has no individual operator license; equipment operators work for whatever CCB-registered contractor employs them.",
      licenseAgency: OR_NO_LICENSE,
      training: [national("Operating Engineers Local 701 apprenticeship", "oe-equipment-operator-apprenticeship", "Heavy equipment operator apprenticeships statewide through Operating Engineers Local 701.")],
    }),
    t("welder", {
      outlook: ol([5470, 5880, 8, 590]),
      stateLicense: "none",
      licenseSummary: "Oregon has no license for welders; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: OR_NO_LICENSE,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([3890, 4460, 15, 400]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Oregon treats HVAC as part of its electrical licensing system rather than CCB: an individual technician holds a Class A or Class B Limited Energy Technician license from BCD (a single tier, no journeyman-to-master ladder), and the business needs BCD's Limited Maintenance Specialty Contractor-HVAC/R license. A technician handling refrigerants still needs the federal EPA Section 608 certification, separate from any state license.",
      licenseSteps: [
        { title: "Limited Energy Technician, Class A or B", detail: "Complete a board-approved apprenticeship, or equivalent experience, and pass BCD's exam for a Class A (broader scope, including protective signaling and life-safety systems) or Class B (narrower, HVAC control wiring) individual license." },
        { title: "Limited Maintenance Specialty Contractor-HVAC/R (optional, business)", detail: "Running your own HVAC business needs this separate BCD business license, which requires employing at least one Class A or Class B technician." },
      ],
      licenseAgency: OR_BCD,
      training: [LEARN_ON_JOB("HVAC contractors and Oregon community college HVAC programs")],
    }),
    t("carpenter", {
      outlook: ol([21940, 24360, 11, 1890]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("carpenter", "Residential General Contractor or Commercial Specialty Contractor") + " It's the largest trade on this page.",
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [national("Carpenters union apprenticeship", "ubc-carpenters-apprenticeship", "Carpentry apprenticeships through the Pacific Northwest Regional Council of Carpenters.")],
    }),
    t("plumber", {
      outlook: ol([6640, 7410, 12, 640]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Oregon licenses plumbers individually through BCD, not CCB: a single Journeyman Plumber (JP) tier, with no separate master plumber license above it. The business needs a separate Plumbing Contractor license.",
      licenseSteps: [
        { title: "Plumber apprentice", detail: "Register as an apprentice and work under a journeyman plumber while completing 576 hours of related classroom training." },
        { title: "Journeyman Plumber (JP)", detail: "After 7,700 hours of experience, pass BCD's State Plumbing Board exam. This individual license, not a business license, is what lets you perform plumbing work in commercial and industrial buildings on your own." },
        { title: "Plumbing contractor (optional, business)", detail: "Running your own plumbing business needs a separate Plumbing Contractor license, which requires employing a journeyman plumber." },
      ],
      licenseAgency: OR_BCD_PLUMB,
      businessNote: "A plumbing business needs BCD's Plumbing Contractor license, which requires employing a licensed journeyman plumber.",
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Oregon UA locals.")],
      payNote: "BLS counts plumbers, pipefitters and steamfitters as one occupation, so these pay and job numbers include pipefitters.",
    }),
    t("painter", {
      outlook: ol([7040, 7790, 11, 640]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("painter", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([2630, 2840, 8, 200]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("concrete finisher", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([2070, 2300, 11, 170]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("drywall installer", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      stateLicense: "worker-certification",
      licenseSummary:
        "Oregon licenses elevator work individually through BCD: a Limited Elevator Journeyman performs electrical and mechanical work on elevators under an elevator contractor's electrical license. O*NET doesn't publish a separate Oregon outlook figure for this occupation, so it's omitted here rather than guessed at.",
      licenseSteps: [
        { title: "Elevator apprentice", detail: "Register with an elevator company and complete a registered elevator mechanic apprenticeship, typically 8,000 hours." },
        { title: "Limited Elevator Journeyman (E)", detail: "Pass BCD's exam and work for a licensed elevator contractor. This individual license covers both electrical and mechanical elevator work." },
        { title: "Elevator contractor (optional, business)", detail: "Running your own elevator business needs a separate BCD elevator contractor license." },
      ],
      licenseAgency: OR_BCD_ELEVATOR,
      training: [national("NEIEP apprenticeship (International Union of Elevator Constructors)", "neiep-elevator-apprenticeship", "Elevator mechanic apprenticeship through Oregon's IUEC local.")],
    }),
    t("flooring-installer", {
      outlook: ol([340, 390, 14, 30]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("flooring installer", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([720, 790, 9, 70]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("glazier", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [national("Glaziers union apprenticeship", "iupat-glaziers-apprenticeship", "Glazier apprenticeships through Oregon IUPAT glaziers locals.")],
    }),
    t("insulation-installer", {
      outlook: ol([680, 760, 11, 60]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("insulation installer", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
    }),
    t("ironworker", {
      outlook: ol([550, 620, 11, 50]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("ironworker", "Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [national("Ironworkers union apprenticeship", "iron-workers-apprenticeship", "Structural and reinforcing ironworker apprenticeships through the Portland-based Oregon local.")],
    }),
    t("mason", {
      outlook: ol([690, 770, 11, 60]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("mason", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [national("Bricklayers union (BAC) apprenticeship", "bac-bricklayers-apprenticeship", "Masonry apprenticeships through the Oregon BAC local.")],
    }),
    t("millwright", {
      outlook: ol([440, 450, 3, 40]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("millwright", "Commercial Specialty Contractor") + " It's one of the smallest trades on this page.",
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [national("Millwrights union apprenticeship", "ubc-millwright-apprenticeship", "Millwright apprenticeships through Oregon carpenters and millwrights locals.")],
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary: "Oregon has no license specifically for pipefitters outside the plumbing system; industrial and commercial pipefitting businesses register with CCB under a Commercial Specialty Contractor endorsement, and individual steam and high-pressure piping work often runs through BCD's boiler licensing instead.",
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Oregon UA locals.")],
      payNote: "Oregon's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      outlook: ol([180, 200, 11, 20]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("plasterer", "Residential or Commercial Specialty Contractor") + " It's the smallest trade on this page with its own outlook data.",
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Plastering and stucco contractors")],
    }),
    t("roofer", {
      outlook: ol([4150, 4700, 13, 360]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("roofer", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([3110, 3390, 9, 290]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("sheet metal worker", "Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [national("Sheet Metal Workers (SMART) apprenticeship", "smart-sheet-metal-apprenticeship", "Sheet metal worker apprenticeships through the Portland-based Oregon local.")],
    }),
    t("solar-installer", {
      outlook: ol([240, 320, 34, 30]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Solar PV work in Oregon needs either a General Journeyman Electrician license or a narrower Limited Renewable Energy Technician (LRT) license, capped at systems up to 50 kW AC; solar thermal work needs either a journeyman plumber or a Solar Heating & Cooling System Installer (STL) license. The business needs a Limited Renewable Energy Contractor license. At 34% growth, it's by far the fastest-growing trade on this page.",
      licenseSteps: [
        { title: "Limited Renewable Energy Technician (LRT) or journeyman electrician", detail: "Solar electric installers need either a full General Journeyman Electrician license or the narrower LRT license, which is capped at PV systems up to 50 kW AC and trains through Oregon's Renewable Energy JATC." },
        { title: "Solar Heating & Cooling System Installer (STL), for thermal systems", detail: "Solar thermal (water and space heating) installers can hold this narrower license instead of a full journeyman plumber license." },
        { title: "Limited Renewable Energy Contractor (optional, business)", detail: "Running your own solar business needs this BCD business license, which requires employing at least one LRT or electrician." },
      ],
      licenseAgency: OR_BCD,
      training: [national("Renewable Energy Joint Apprenticeship Training Committee (RE JATC)", "re-jatc-solar-apprenticeship", "Oregon's apprenticeship program for the LRT and STL renewable-energy specialty licenses.")],
    }),
    t("sprinkler-fitter", {
      stateLicense: "contractor",
      licenseSummary:
        "Fire sprinkler work in Oregon needs two separate licenses from two separate agencies: a CCB Fire Sprinkler Contractor endorsement and a Fire Protection System License from the Oregon State Fire Marshal (OSFM), which administers its own exam (NICET certification can substitute). Both renew every two years.",
      licenseSteps: [
        { title: "No individual journeyman license", detail: "Oregon doesn't separately license the individual sprinkler fitter; the business holds both a CCB Fire Sprinkler Contractor endorsement and an OSFM Fire Protection System License." },
      ],
      licenseAgency: OR_OSFM_SPRINKLER,
      businessNote: "A fire protection business needs both a CCB Fire Sprinkler Contractor endorsement and a separate Fire Protection System License from the Oregon State Fire Marshal.",
      training: [UA_669],
      payNote: "Oregon's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      outlook: ol([1700, 1920, 12, 140]),
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("tile setter", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      training: [LEARN_ON_JOB("Tile contractors")],
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: orCcbSummary("waterproofing installer", "Residential or Commercial Specialty Contractor"),
      licenseAgency: OR_CCB,
      businessNote: orCcbNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in Oregon or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "Career and Technical Education (CTE)",
      detail: "Oregon funds CTE programs, including construction trades pathways, in high schools statewide, often paired with dual-credit agreements with a local community college so students can earn college credit toward a trades certificate before graduating.",
      source: OR_CTE,
    },
  ],
  adults: [
    {
      title: "BOLI Apprenticeship and Training Division",
      detail: "Oregon's Bureau of Labor and Industries registers and oversees apprenticeship programs across the trades statewide; apprentices earn wages from day one toward a state-registered credential, with no tuition debt.",
      source: OR_BOLI_APPRENTICE,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, Oregon statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "Oregon long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=OR" },
    OR_CCB,
    OR_BCD,
    OR_BCD_ELEC,
    OR_BCD_PLUMB,
    OR_BCD_ELEVATOR,
    OR_OSFM_SPRINKLER,
    OR_BOLI_APPRENTICE,
    OR_CTE,
    OR_OSAC,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

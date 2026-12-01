// Alaska state guide (published).
// State-neutral trade text comes from trade-base.ts; everything here is Alaska-specific and sourced.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, UA_669, national, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "Alaska";

const AK_CBPL: SourceRef = { label: "Alaska Division of Corporations, Business and Professional Licensing (CBPL), Construction Contractors", url: "https://www.commerce.alaska.gov/web/cbpl/ProfessionalLicensing/ConstructionContractors.aspx" };
const AK_COF: SourceRef = { label: "Alaska Dept. of Labor, Mechanical Inspection Section, Certificates of Fitness", url: "https://labor.alaska.gov/lss/mihome.htm" };
const AK_ELEC_ADMIN: SourceRef = { label: "Alaska CBPL, Electrical Administrator license", url: "https://www.commerce.alaska.gov/web/cbpl/ProfessionalLicensing/ElectricalAdministrators.aspx" };
const AK_MECH_ADMIN: SourceRef = { label: "Alaska CBPL, Mechanical Administrator license", url: "https://www.commerce.alaska.gov/web/cbpl/ProfessionalLicensing/MechanicalAdministrators.aspx" };
const AK_FIRE: SourceRef = { label: "13 AAC 50.035, Alaska fire-system permits for water-based sprinkler systems", url: "https://www.law.cornell.edu/regulations/alaska/13-AAC-50.035" };
const AK_NO_LICENSE: SourceRef = { label: "Alaska CBPL, who needs a construction contractor license", url: "https://www.commerce.alaska.gov/web/cbpl/ProfessionalLicensing/ConstructionContractors/ConstructionContractorsFAQs.aspx" };
const AK_APPRENTICE: SourceRef = { label: "Alaska Dept. of Labor, Apprenticeship Office / Alaska Workforce Investment Board", url: "https://awib.alaska.gov/apprentice/" };
const AK_WORKS: SourceRef = { label: "Alaska Works Partnership, Hands-On Trades Training (youth pre-apprenticeship)", url: "https://alaskaworks.org" };
const AK_APS: SourceRef = { label: "Alaska Performance Scholarship (ACPE)", url: "https://acpe.alaska.gov/APS" };

const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const akSpecialtySummary = (trade_: string) =>
  `Alaska has no individual ${trade_} license; the business registers as a CBPL Specialty Contractor, bonded and insured, with no trade exam.`;
const akSpecialtyNote = "CBPL's Specialty Contractor registration has no trade exam; the real gate is the bond, insurance and an Alaska business license, not a test.";

export const ALASKA: StateGuide = {
  locationHints: { zip3: [[995, 999]], cities: ["Anchorage", "Fairbanks", "Juneau", "Wasilla", "Sitka", "Ketchikan", "Kodiak", "Bethel"] },
  slug: "alaska",
  code: "AK",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "Alaska long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=AK",
  },
  intro:
    "A field guide to 25 construction trades in Alaska: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 16,000 people in Alaska, the smallest workforce of any state on this site, with laborers (about 3,960) the largest trade and equipment operators (about 3,320) close behind.",
    "Alaska's electrician and plumber licensing splits across two different state agencies for two different purposes: the Dept. of Labor's Mechanical Inspection Section issues the individual Journeyman Certificate of Fitness needed to actually perform electrical or plumbing code work, while a separate CBPL credential, the Electrical Administrator or Mechanical Administrator license, is needed to supervise or qualify a contracting business. The Administrator license can't be used to perform code work itself; it's purely for running the business.",
    "Carpenter is the only large trade projected to shrink in Alaska, down 5% over the next decade, the steepest decline of any trade on this page; several other trades (laborer, equipment operator, welder, HVAC, plumber, painter, concrete worker, ironworker) are also projected to shrink modestly, a pattern distinct from most states built so far.",
    "Millwright is the fastest-growing trade on this page with real Alaska-specific data, at 12%, despite being one of the smaller trades by headcount (about 220 statewide).",
    "O*NET doesn't publish Alaska-specific outlook figures for mason, plasterer-stucco-mason, solar installer or tile setter, almost certainly because Alaska's population is too small for those niche trades to have a separate state-level estimate; they're omitted here rather than guessed at.",
  ],
  costMarker: { label: "Alaska Performance Scholarship", value: "up to $7,000/yr", note: "the Alaska Performance Scholarship pays eligible Alaska high school graduates up to $7,000 a year (up to $28,000 total) toward a university, community college or approved career and technical education program in the state, construction trade programs included" },
  licensingOverview:
    "Alaska licenses construction businesses through CBPL's Construction Contractors program (General, Specialty, Mechanical and Handyman Contractor registrations), none of which require a trade exam; the gate is a bond, liability insurance and an Alaska business license. But three trades run through a very different, two-agency system: electrician and plumber each need an individual Certificate of Fitness (COF) from the Dept. of Labor's Mechanical Inspection Section just to perform code work, and a business in either trade also needs an Electrical Administrator or Mechanical Administrator license from CBPL, held by a specific individual, to supervise the work and qualify the contractor registration. The Administrator license is strictly supervisory: by the department's own rule, an Administrator \"may not conduct code work using\" that license alone. HVAC technicians need the Mechanical Administrator for the business but have no individual code-work COF of their own.",
  overtimeNote:
    "Most of these jobs pay by the hour, and federal law requires time-and-a-half for hourly workers past 40 hours in a week. Overtime is common across these trades, and the pay figures on this page leave it out, so many workers earn more than shown. How much depends on the employer, the season and the project.",
  overtimeSource: { label: "U.S. Department of Labor, overtime pay under the Fair Labor Standards Act", url: "https://www.dol.gov/agencies/whd/overtime" },
  safety: {
    note:
      "Every one of these trades has real physical risk, and the industry takes it seriously: many employers and training programs start new workers with OSHA 10 safety training. Alaska's climate adds its own hazards: cold-weather injury risk for months of the year, and shorter daylight for outdoor work in winter. Falls are the leading cause of death in construction nationally, 389 of 1,034 construction deaths in 2024.",
    source: { label: "OSHA Fall Prevention Campaign (BLS 2024 data)", url: "https://www.osha.gov/stop-falls" },
  },
  business: {
    lead:
      "Owning your own shop is a real path in every one of these trades, and it's how some tradespeople earn far more than any wage on this page. It's also where the most risk lives.",
    upside: [
      "Owners set their own prices and schedules. The pay figures on this page leave out the self-employed entirely, so they say nothing about what owners earn.",
      "CBPL's Specialty Contractor registration has no trade exam, which lowers the barrier to starting a small shop compared to states that test every contractor.",
      "Remote communities across Alaska often have little local competition, which can mean steadier work and higher rates for a shop willing to travel.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "Alaska's bond, insurance and business-license requirements, and for electricians and plumbers, the added Administrator-license step, are real upfront costs before a shop can legally bid its own jobs. Travel and shipping costs for materials in remote areas add another layer most states don't have.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then register with CBPL (or qualify for the Administrator license) and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      AK_CBPL,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([3960, 3860, -3, 300]),
      stateLicense: "none",
      licenseSummary: "Alaska has no license, individual or business, specifically for construction laborers; laborers work for whatever CBPL-registered contractor employs them. It's the largest trade on this page, though projected to shrink slightly.",
      licenseAgency: AK_NO_LICENSE,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships through Alaska LiUNA locals.")],
    }),
    t("electrician", {
      outlook: ol([1820, 1850, 2, 160]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Alaska splits electrician licensing across two agencies for two different purposes: the Dept. of Labor's Mechanical Inspection Section issues the individual Journeyman Certificate of Fitness needed to actually perform electrical code work, and CBPL separately issues an Electrical Administrator license, held by a specific individual, needed to supervise or qualify an electrical contracting business. The Administrator license doesn't authorize code work on its own.",
      licenseSteps: [
        { title: "Electrician Trainee Certificate of Fitness", detail: "Register with the Mechanical Inspection Section as a trainee and work under a journeyman's supervision; hours worked in Alaska without a trainee COF don't count. Most people log their hours inside a registered apprenticeship." },
        { title: "Residential Wireman Certificate of Fitness (optional)", detail: "After 4,000 hours, pass the state exam to work as a journeyman on residential jobs only (on commercial sites you still count as a trainee)." },
        { title: "Electrician Journeyman Certificate of Fitness", detail: "After 8,000 hours, at least 6,000 of them commercial or industrial, pass the state exam. This individual COF, not the Administrator license, is what lets you perform NEC-regulated electrical work." },
        { title: "Electrical Administrator license (for a business)", detail: "Running your own electrical contracting business needs this separate, individually-held CBPL license (categories include Unlimited Commercial Wiring and Residential Wiring), which requires several years of journeyman experience to qualify for but cannot itself be used to perform code work." },
      ],
      licenseAgency: AK_COF,
      training: [national("IBEW apprenticeship (Local 1547, Anchorage)", "ibew-electrician-apprenticeship", "Joint apprenticeship training for electricians through Alaska's IBEW local.")],
    }),
    t("equipment-operator", {
      outlook: ol([3320, 3270, -2, 260]),
      stateLicense: "none",
      licenseSummary: "Alaska has no individual operator license; equipment operators work for whatever CBPL-registered contractor employs them. It's the second-largest trade on this page.",
      licenseAgency: AK_NO_LICENSE,
      training: [national("Operating Engineers Local 302 apprenticeship", "oe-equipment-operator-apprenticeship", "Heavy equipment operator apprenticeships statewide through Operating Engineers Local 302.")],
    }),
    t("welder", {
      outlook: ol([860, 840, -2, 80]),
      stateLicense: "none",
      licenseSummary: "Alaska has no license for welders; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: AK_NO_LICENSE,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([430, 420, -1, 40]),
      stateLicense: "contractor",
      licenseSummary:
        "Unlike electricians and plumbers, HVAC technicians in Alaska have no individual Certificate of Fitness; the business needs a Mechanical Administrator license (Unlimited HVAC/Sheet Metal or Mechanical Systems Temperature Control category) held by one individual, but day-to-day technicians don't need their own state credential. A technician handling refrigerants still needs the federal EPA Section 608 certification, separate from any state license.",
      licenseSteps: [
        { title: "No individual Certificate of Fitness", detail: "Alaska does not issue an individual HVAC technician credential the way it does for electricians and plumbers. A business needs a Mechanical Administrator license (held by one individual) in the HVAC/Sheet Metal or Mechanical Systems Temperature Control category, and anyone handling refrigerants still needs the federal EPA Section 608 certification." },
      ],
      licenseAgency: AK_MECH_ADMIN,
      training: [LEARN_ON_JOB("Mechanical contractors and Alaska technical college HVAC programs")],
    }),
    t("carpenter", {
      outlook: ol([2410, 2290, -5, 160]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("carpenter") + " It's the third-largest trade on this page, but also the steepest decliner, projected to shrink 5% over the next decade.",
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [national("Carpenters union apprenticeship", "ubc-carpenters-apprenticeship", "Carpentry apprenticeships through the Alaska Carpenters union.")],
    }),
    t("plumber", {
      outlook: ol([1260, 1250, -1, 100]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Alaska's plumber licensing mirrors its electrician system: the Dept. of Labor's Mechanical Inspection Section issues the individual Journeyman Certificate of Fitness needed to perform plumbing code work, and CBPL separately issues a Mechanical Administrator license, held by a specific individual, needed to supervise or qualify a plumbing (Mechanical Contractor) business.",
      licenseSteps: [
        { title: "Plumber Trainee Certificate of Fitness", detail: "Register with the Mechanical Inspection Section as a trainee and work under a journeyman's supervision while logging hours toward the 8,000 needed for journeyman." },
        { title: "Plumber Journeyman Certificate of Fitness", detail: "After the required hours, pass the state exam. This individual COF, not the Administrator license, is what lets you perform code-regulated plumbing work." },
        { title: "Mechanical Administrator license (for a business)", detail: "Running your own plumbing business needs this separate, individually-held CBPL license (in the Unlimited Commercial & Industrial Plumbing or Residential Plumbing & Hydronic Heating category), which requires years of journeyman experience to qualify for but cannot itself be used to perform code work." },
      ],
      licenseAgency: AK_COF,
      businessNote: "A plumbing business needs a Mechanical Administrator license, held by a specific individual, assigned to its Mechanical Contractor registration.",
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Alaska UA locals.")],
    }),
    t("painter", {
      outlook: ol([540, 530, -2, 40]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("painter"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([240, 230, -4, 20]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("concrete finisher"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([90, 90, 0, 10]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("drywall installer"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      outlook: ol([30, 40, 3, 0]),
      stateLicense: "none",
      licenseSummary:
        "Alaska doesn't issue a separate state elevator mechanic license; the recognized credential is the NEIEP mechanic certification earned through an IUEC apprenticeship, with the state's Mechanical Inspection Section handling equipment inspection rather than individually licensing mechanics. It's one of the smallest trades on this page.",
      licenseAgency: AK_COF,
      training: [national("NEIEP apprenticeship (International Union of Elevator Constructors)", "neiep-elevator-apprenticeship", "Elevator mechanic apprenticeship through Alaska's IUEC local.")],
    }),
    t("flooring-installer", {
      outlook: ol([30, 40, 3, 0]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("flooring installer"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([120, 120, 1, 10]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("glazier"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Glazing contractors")],
    }),
    t("insulation-installer", {
      outlook: ol([100, 100, 3, 10]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("insulation installer") + " With Alaska's climate, insulation work is steadier here than in most states.",
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
    }),
    t("ironworker", {
      outlook: ol([90, 90, -1, 10]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("ironworker"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [national("Ironworkers union apprenticeship", "iron-workers-apprenticeship", "Structural and reinforcing ironworker apprenticeships through Alaska ironworkers locals.")],
    }),
    t("mason", {
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("mason"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [national("Bricklayers union (BAC) apprenticeship", "bac-bricklayers-apprenticeship", "Masonry apprenticeships through the Pacific Northwest BAC district serving Alaska.")],
      payNote: "O*NET doesn't publish an Alaska-specific outlook figure for masons, likely because the trade is too small in the state for a separate estimate.",
    }),
    t("millwright", {
      outlook: ol([220, 240, 12, 20]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("millwright") + " At 12% growth, it's the fastest-growing trade on this page with real Alaska-specific data, despite being one of the smaller trades by headcount.",
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [national("Millwrights union apprenticeship", "ubc-millwright-apprenticeship", "Millwright apprenticeships through Alaska carpenters and millwrights locals.")],
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary: "Alaska has no individual pipefitter Certificate of Fitness; industrial and commercial pipefitting businesses need a Mechanical Administrator license in the Heating, Cooling, and Process Piping category, the same system that covers plumbing.",
      licenseAgency: AK_MECH_ADMIN,
      businessNote: akSpecialtyNote,
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Alaska UA locals.")],
      payNote: "Alaska's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("plasterer"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Plastering and stucco contractors")],
      payNote: "O*NET doesn't publish an Alaska-specific outlook figure for plasterers, likely because the trade is too small in the state for a separate estimate.",
    }),
    t("roofer", {
      outlook: ol([280, 280, 0, 20]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("roofer"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([340, 340, 1, 30]),
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("sheet metal worker"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [national("Sheet Metal Workers (SMART) apprenticeship", "smart-sheet-metal-apprenticeship", "Sheet metal worker apprenticeships through Alaska SMART locals.")],
    }),
    t("solar-installer", {
      stateLicense: "none",
      licenseSummary: "Alaska has no license dedicated to solar; PV wiring is electrical work and falls under the same Electrical Administrator/Journeyman Certificate of Fitness system as any other electrical job.",
      licenseAgency: AK_ELEC_ADMIN,
      training: [LEARN_ON_JOB("Solar installation contractors")],
      payNote: "O*NET doesn't publish an Alaska-specific outlook figure for solar installers, likely because the trade is too small in the state for a separate estimate.",
    }),
    t("sprinkler-fitter", {
      stateLicense: "contractor",
      licenseSummary:
        "Fire sprinkler work in Alaska runs through the Division of Fire and Life Safety, which issues fire-system permits to individuals by class: IIA (maintenance and testing), IIB (installation, maintenance and testing), IIC (design and installation) and IIC-DO (design only), each tied to NICET certification and years of experience. A sprinkler company must employ enough permit holders to directly oversee its work, and like any construction business it registers with CBPL. Fitters working under a permit holder need no permit of their own.",
      licenseSteps: [
        { title: "Fitter (no individual permit needed)", detail: "Hands-on fitters can work under the direct oversight of a company's permit holder; most train through a union apprenticeship such as UA Local 669's." },
        { title: "Fire-system permit, Class IIA or IIB", detail: "With 2 years of experience and NICET Level II certification, apply to the state fire marshal for a IIA (maintenance and testing) or IIB (installation, maintenance and testing) permit." },
        { title: "Fire-system permit, Class IIC or IIC-DO", detail: "With 5 years of experience and NICET Level III in automatic sprinkler systems, qualify for IIC (design and installation) or IIC-DO (design only)." },
        { title: "Fire protection contractor (business)", detail: "Running a fire sprinkler business needs a CBPL Construction Contractor registration and at least one employee holding the fire-system permit class that matches the work." },
      ],
      licenseAgency: AK_FIRE,
      businessNote: "Running a fire sprinkler business needs a CBPL Construction Contractor registration and at least one employee holding the fire-system permit class that matches the work.",
      training: [UA_669],
      payNote: "Alaska's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("tile setter"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      training: [LEARN_ON_JOB("Tile contractors")],
      payNote: "O*NET doesn't publish an Alaska-specific outlook figure for tile setters, likely because the trade is too small in the state for a separate estimate.",
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: akSpecialtySummary("waterproofing installer"),
      licenseAgency: AK_CBPL,
      businessNote: akSpecialtyNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in Alaska or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "Alaska Works Partnership, Hands-On Trades Training",
      detail: "Free pre-apprenticeship classes for high school students 16 and older (seniors included), run through local school districts in partnership with Alaska Works Partnership: construction math, power tools, site safety, hands-on projects and a direct pathway into a registered apprenticeship.",
      source: AK_WORKS,
    },
  ],
  adults: [
    {
      title: "Alaska Apprenticeship Office",
      detail: "The state's Dept. of Labor registers and oversees apprenticeship programs across the trades; apprentices earn wages from day one toward a state-registered credential, with no tuition debt.",
      source: AK_APPRENTICE,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, Alaska statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "Alaska long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=AK" },
    AK_CBPL,
    AK_COF,
    AK_ELEC_ADMIN,
    AK_MECH_ADMIN,
    AK_FIRE,
    AK_APPRENTICE,
    AK_WORKS,
    AK_APS,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

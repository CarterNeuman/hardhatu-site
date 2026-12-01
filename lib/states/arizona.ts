// Arizona state guide (published).
// State-neutral trade text comes from trade-base.ts; everything here is Arizona-specific and sourced.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, national, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "Arizona";

const AZ_ROC: SourceRef = { label: "Arizona Registrar of Contractors (ROC), license classifications", url: "https://roc.az.gov/license-classifications" };
const AZ_ROC_DUAL: SourceRef = { label: "Ariz. Admin. Code R4-9-104, dual contractor license classifications", url: "https://www.law.cornell.edu/regulations/arizona/Ariz-Admin-Code-SS-R4-9-104" };
const AZ_ROC_SOLAR: SourceRef = { label: "NASCLA, Arizona Registrar of Contractors solar licensing requirements", url: "https://www.nascla.org/sites/default/files/content-files/Supplemental%20Forms/Solar%20Licensing%20Requirements.pdf" };
const AZ_JTED: SourceRef = { label: "Arizona Department of Education, Joint Technical Education Districts", url: "https://www.azed.gov/cte/jteds" };
const AZ_APPRENTICESHIP: SourceRef = { label: "Arizona@Work, Registered Apprenticeship", url: "https://arizonaatwork.com/explore-services/apprenticeships" };

const azClass = (code: string, name: string) => ({ label: `Arizona ROC, ${code} ${name} classification (dual commercial/residential)`, url: AZ_ROC_DUAL.url } as SourceRef);
const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const azBusinessNote =
  "ROC licenses the business; its qualifying party has to show experience and pass a trade exam, but the workers on the crew don't need their own license.";

export const ARIZONA: StateGuide = {
  locationHints: { zip3: [[850, 865]], cities: ["Phoenix", "Tucson", "Mesa", "Chandler", "Scottsdale", "Glendale", "Tempe", "Flagstaff"] },
  slug: "arizona",
  code: "AZ",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "Arizona long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=AZ",
  },
  intro:
    "A field guide to 25 construction trades in Arizona: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 174,000 people in Arizona, with carpenters (about 24,000) and laborers (about 45,000) the two largest trades.",
    "Arizona licenses almost every trade on this page the same way, at the business level only, through the Registrar of Contractors (ROC). There's no individual journeyman or master exam for any trade here, not even electrical or plumbing.",
    "ROC's classifications come in matching sets: a commercial-only code (C-), a residential-only code (R-), and a dual code (CR-) that covers both. Most small shops hold the dual version, so this page cites the CR- code for each trade.",
    "Solar installer is projected to grow 41% in Arizona, by far the fastest of any trade on this page; HVAC technician (20%) and electrician (19%) are the next fastest, which tracks with Arizona's climate and its fast-growing solar market.",
    "Stucco and exterior plaster work (plasterer-stucco-mason) is a noticeably bigger trade in Arizona than in most states, since stucco is the default exterior finish on the majority of Phoenix-area homes.",
  ],
  costMarker: { label: "Arizona's Joint Technical Education Districts (JTEDs)", value: "$0", note: "Arizona funds career and technical education, including many trades programs, through regional JTEDs like West-MEC and EVIT; a public high schooler can usually attend a JTED trades program tuition-free, for part of the school day alongside classes at their home high school" },
  licensingOverview:
    "Arizona licenses construction businesses, not individual tradesworkers, through the Registrar of Contractors (ROC), the same pattern across nearly every trade on this page, electrical and plumbing included. ROC's classifications come in matching sets for most trades: a commercial-only code (the C- prefix), a residential-only code (R-), and a dual code (CR-) that lets one license cover both; most small and mid-sized shops carry the dual version, which is what this page cites. Getting one of these classifications means a business's qualifying party has to document relevant experience and pass a trade exam (and, for most classifications, a statutes-and-rules exam), but the workers that qualifying party employs don't carry an individual license of their own. There's no dedicated solar contractor license in Arizona; solar electrical work falls under the same CR-11/C-11/R-11 Electrical classification as any other electrical work, and solar water heating and solar-thermal work fall under specific plumbing and HVAC subclasses (CR-77, CR-78, CR-79) built for that purpose.",
  overtimeNote:
    "Most of these jobs pay by the hour, and federal law requires time-and-a-half for hourly workers past 40 hours in a week. Overtime is common across these trades, and the pay figures on this page leave it out, so many workers earn more than shown. How much depends on the employer, the season and the project.",
  overtimeSource: { label: "U.S. Department of Labor, overtime pay under the Fair Labor Standards Act", url: "https://www.dol.gov/agencies/whd/overtime" },
  safety: {
    note:
      "Every one of these trades has real physical risk, and the industry takes it seriously: many employers and training programs start new workers with OSHA 10 safety training, and OSHA requires fall protection at 6 feet on construction sites. Falls are the leading cause of death in construction, 389 of 1,034 construction deaths in 2024. Arizona's summer heat adds its own risk: outdoor trades face real heat-illness danger on the job from roughly May through September.",
    source: { label: "OSHA Fall Prevention Campaign (BLS 2024 data)", url: "https://www.osha.gov/stop-falls" },
  },
  business: {
    lead:
      "Owning your own shop is a real path in every one of these trades, and it's how some tradespeople earn far more than any wage on this page. It's also where the most risk lives.",
    upside: [
      "Owners set their own prices and schedules. The pay figures on this page leave out the self-employed entirely, so they say nothing about what owners earn.",
      "Since Arizona licenses the business rather than each worker, an experienced tradesperson who qualifies as a license's responsible party can start a company without every future hire needing their own state exam.",
      "Arizona's fast-growing Phoenix and Tucson metro areas mean steady construction demand for a well-run shop.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "ROC's bonding, insurance and experience requirements for a specialty contractor license are real upfront costs before a business can legally bid its own jobs.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then qualify as a license's responsible party and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      AZ_ROC,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([45000, 52200, 16, 4400]),
      stateLicense: "none",
      licenseSummary: "Arizona has no license, individual or business, specifically for construction laborers; laborers work under whatever ROC license the hiring contractor holds. It's the largest trade on this page.",
      licenseAgency: AZ_ROC,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships.")],
    }),
    t("electrician", {
      outlook: ol([19000, 22600, 19, 1950]),
      stateLicense: "contractor",
      licenseSummary:
        "Arizona has no individual electrician license. Electrical businesses need ROC's CR-11 classification (C-11 commercial-only or R-11 residential-only are also available), and that same classification covers solar electrical work, no separate solar license exists.",
      licenseSteps: [
        { title: "No individual state license", detail: "Arizona doesn't license electricians individually; a business needs ROC's CR-11 Electrical classification, earned by its qualifying party passing a trade exam and a statutes-and-rules exam after 4 years of documented journeyman-level experience. The same classification also covers solar electrical work." },
      ],
      licenseAgency: azClass("CR-11", "Electrical"),
      training: [national("IBEW apprenticeship (Local 640, Phoenix / Local 769, Tucson)", "ibew-electrician-apprenticeship", "Joint apprenticeship training for electricians, split between the two locals by region.")],
    }),
    t("equipment-operator", {
      outlook: ol([9000, 10170, 13, 870]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual operator license; excavating and grading businesses need a general engineering classification from ROC.",
      licenseAgency: AZ_ROC,
      businessNote: azBusinessNote,
      training: [national("Operating Engineers Local 428 apprenticeship", "oe-equipment-operator-apprenticeship", "Heavy equipment operator apprenticeships, statewide through the Arizona local.")],
    }),
    t("welder", {
      outlook: ol([6500, 7150, 10, 650]),
      stateLicense: "contractor",
      licenseSummary: "Arizona licenses welding businesses, not individual welders: a company contracting welding work needs an ROC welding license (CR-56 dual, or C-56 commercial or R-56 residential). A welder working as an employee needs no license of their own; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: azClass("CR-56", "Welding"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([11500, 13800, 20, 1150]),
      stateLicense: "contractor",
      licenseSummary:
        "Arizona has no individual HVAC technician license. A business needs ROC's CR-39 Air Conditioning and Refrigeration classification (or CR-79 when the work includes solar space heating and cooling). A technician handling refrigerants still needs the federal EPA Section 608 certification, separate from any state license, and it matters here: Arizona's summer cooling demand makes HVAC one of the faster-growing trades on this page.",
      licenseSteps: [
        { title: "No individual state license", detail: "Arizona does not license HVAC technicians individually. A business needs ROC's CR-39 classification, and anyone handling refrigerants still needs the federal EPA Section 608 certification." },
      ],
      licenseAgency: azClass("CR-39", "Air Conditioning and Refrigeration"),
      training: [LEARN_ON_JOB("HVAC contractors and Arizona's JTED trades programs")],
    }),
    t("carpenter", {
      outlook: ol([24000, 27360, 14, 2350]),
      stateLicense: "contractor",
      licenseSummary: azBusinessNote.replace("ROC licenses the business", "ROC licenses carpentry businesses under its CR-7 Carpentry classification") + " It's one of the two largest trades on this page.",
      licenseAgency: azClass("CR-7", "Carpentry"),
      training: [national("Carpenters union apprenticeship", "ubc-carpenters-apprenticeship", "Carpentry apprenticeships through the Southwest Mountain States Regional Council of Carpenters.")],
    }),
    t("plumber", {
      outlook: ol([11000, 12650, 15, 1070]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual plumber license; plumbing businesses need ROC's CR-37 classification (or CR-77/CR-78 when the work includes solar water heating).",
      licenseSteps: [
        { title: "No individual state license", detail: "Arizona does not license plumbers individually. Most plumbers learn through an apprenticeship or on the job, and the business they work for holds ROC's CR-37 classification." },
        { title: "Plumbing contractor (optional, business)", detail: "Running your own plumbing business needs ROC's CR-37 classification (C-37 commercial or R-37 residential), or CR-77/CR-78 when the work includes solar water heating." },
      ],
      licenseAgency: azClass("CR-37", "Plumbing, Including Solar"),
      businessNote: "A plumbing business needs ROC's CR-37 classification; boilers, steamfitting and process piping fall under the separate CR-74 classification rather than CR-37 itself.",
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Phoenix and Tucson UA locals.")],
      payNote: "BLS counts plumbers, pipefitters and steamfitters as one occupation, so these pay and job numbers include pipefitters.",
    }),
    t("painter", {
      outlook: ol([7500, 8100, 8, 630]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual painter license; painting businesses need ROC's CR-34 Painting and Wall Covering classification.",
      licenseAgency: azClass("CR-34", "Painting and Wall Covering"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([9500, 10640, 12, 790]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual concrete finisher license; concrete businesses need ROC's CR-9 classification.",
      licenseAgency: azClass("CR-9", "Concrete"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([4000, 4360, 9, 330]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual drywall license; drywall businesses need ROC's CR-10 classification.",
      licenseAgency: azClass("CR-10", "Drywall"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      outlook: ol([700, 770, 10, 60]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual elevator mechanic license; elevator businesses need ROC's CR-12 classification. Unlike some states, there's no separate state certificate for the individual mechanic on top of the business license.",
      licenseAgency: azClass("CR-12", "Elevators"),
      businessNote: azBusinessNote,
      training: [national("International Union of Elevator Constructors (IUEC) apprenticeship", "neiep-elevator-apprenticeship", "Elevator constructor apprenticeship through NEIEP, based in the Phoenix area.")],
    }),
    t("flooring-installer", {
      outlook: ol([900, 1000, 11, 80]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual flooring license; flooring businesses need ROC's CR-8 Floor Covering classification.",
      licenseAgency: azClass("CR-8", "Floor Covering"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([1300, 1420, 9, 110]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no classification named specifically for glazing; glass and window installation generally falls under ROC's broader specialty or general contracting classifications depending on the scope of the job.",
      licenseAgency: AZ_ROC,
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Glazing contractors")],
    }),
    t("insulation-installer", {
      outlook: ol([900, 960, 7, 70]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual insulation license; insulation businesses need ROC's CR-40 classification.",
      licenseAgency: azClass("CR-40", "Insulation"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
    }),
    t("ironworker", {
      outlook: ol([1700, 1900, 12, 140]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no classification named specifically for ironwork; structural steel and aluminum erection falls under ROC's CR-17 Steel and Aluminum Erection classification, with reinforcing bar and wire mesh work carved out separately under CR-70.",
      licenseAgency: azClass("CR-17", "Steel and Aluminum Erection"),
      businessNote: azBusinessNote,
      training: [national("Ironworkers union apprenticeship", "iron-workers-apprenticeship", "Structural and reinforcing ironworker apprenticeships through the Phoenix-based Arizona local.")],
    }),
    t("mason", {
      outlook: ol([2600, 2860, 10, 220]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual mason license; masonry businesses need ROC's CR-31 classification.",
      licenseAgency: azClass("CR-31", "Masonry"),
      businessNote: azBusinessNote,
      training: [national("Bricklayers union (BAC) apprenticeship", "bac-bricklayers-apprenticeship", "Masonry apprenticeships through the Arizona BAC local.")],
    }),
    t("millwright", {
      outlook: ol([450, 480, 8, 40]),
      stateLicense: "contractor",
      licenseSummary:
        "Arizona has no classification dedicated to millwrights; industrial-machinery installation generally gets covered case by case under whichever ROC specialty classification matches the equipment involved, or under a general contracting classification for the site. It's the smallest trade on this page.",
      licenseAgency: AZ_ROC,
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Industrial and millwright contractors")],
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary: "Arizona licenses industrial and commercial pipefitting under ROC's CR-74 Boilers, Steamfitting and Process Piping classification, separate from the CR-37 Plumbing classification that covers plumbers.",
      licenseAgency: azClass("CR-74", "Boilers, Steamfitting and Process Piping, Including Solar"),
      businessNote: azBusinessNote,
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through Phoenix and Tucson UA locals.")],
      payNote: "Arizona's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      outlook: ol([5500, 6220, 13, 490]),
      stateLicense: "contractor",
      licenseSummary:
        "Arizona has no individual plasterer license; stucco and plastering businesses need ROC's CR-36 classification. Stucco is the default exterior finish on most Phoenix-area homes, which makes this a noticeably bigger trade here than in most other states.",
      licenseAgency: azClass("CR-36", "Plastering"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Plastering and stucco contractors")],
    }),
    t("roofer", {
      outlook: ol([4800, 5470, 14, 400]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual roofer license; roofing businesses need ROC's C-42 Roofing classification.",
      licenseAgency: { label: "Arizona ROC, C-42 Roofing classification", url: AZ_ROC_DUAL.url },
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([2800, 3110, 11, 240]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual sheet metal license; sheet metal businesses need ROC's C-45 Sheet Metal classification.",
      licenseAgency: { label: "Arizona ROC, C-45 Sheet Metal classification", url: AZ_ROC_DUAL.url },
      businessNote: azBusinessNote,
      training: [national("Sheet Metal Workers (SMART) apprenticeship", "smart-sheet-metal-apprenticeship", "Sheet metal worker apprenticeships through the Phoenix-based Arizona local.")],
    }),
    t("solar-installer", {
      outlook: ol([2800, 3950, 41, 320]),
      stateLicense: "contractor",
      licenseSummary:
        "Arizona has no dedicated solar contractor license; a solar installation business needs the same CR-11 Electrical classification as any other electrical contractor (the state's largest solar market runs on the regular electrical license, not a separate solar one). At 41% growth, it's by far the fastest-growing trade on this page.",
      licenseAgency: azClass("CR-11", "Electrical (including solar electric)"),
      businessNote: "There's no separate solar contractor license; the CR-11 Electrical classification covers the wiring and electrical connection work, which is why most solar installers in Arizona are licensed electricians or work for an electrically licensed company.",
      training: [LEARN_ON_JOB("Solar installation contractors")],
    }),
    t("sprinkler-fitter", {
      stateLicense: "contractor",
      licenseSummary: "Arizona does not license fire sprinkler installers individually. A business needs ROC's CR-16 Fire Protection Systems classification. Any NICET certification an installer holds is an employer or industry credential, not a state requirement.",
      licenseSteps: [
        { title: "No individual installer license", detail: "Arizona does not license fire sprinkler installers individually; the business holds ROC's CR-16 classification." },
      ],
      licenseAgency: azClass("CR-16", "Fire Protection Systems"),
      businessNote: "A fire protection business needs ROC's CR-16 classification.",
      training: [national("UA Road Sprinkler Fitters Local 669", "ua-669-sprinkler-fitter-apprenticeship", "Five-year registered apprenticeship for sprinkler system installation, hired through a signatory contractor, with training in the Phoenix area.")],
      payNote: "Arizona's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      outlook: ol([3200, 3680, 15, 280]),
      stateLicense: "contractor",
      licenseSummary: "Arizona has no individual tile setter license; tile businesses need ROC's CR-48 Ceramic, Plastic and Metal Tile classification.",
      licenseAgency: azClass("CR-48", "Ceramic, Plastic and Metal Tile"),
      businessNote: azBusinessNote,
      training: [LEARN_ON_JOB("Tile contractors")],
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: "Arizona has no classification named specifically for waterproofing; this work generally falls under ROC's C-42 Roofing classification or whatever broader specialty classification covers the surface being waterproofed.",
      licenseAgency: { label: "Arizona ROC, C-42 Roofing classification", url: AZ_ROC_DUAL.url },
      businessNote: azBusinessNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in Arizona or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "Joint Technical Education Districts (JTEDs)",
      detail: "Arizona funds regional JTEDs like West-MEC (West Valley) and EVIT (East Valley) that run free, half-day trades programs for high schoolers from member districts, alongside their regular classes at their home high school. Programs include electrical, plumbing, HVAC, welding, construction technology and more, and some let students earn industry certifications before graduating.",
      source: AZ_JTED,
    },
  ],
  adults: [
    {
      title: "Arizona@Work Registered Apprenticeship",
      detail: "Connects adults to employer-sponsored, state-registered apprenticeship programs statewide; apprentices earn wages from day one toward a nationally recognized credential, with no tuition debt.",
      source: AZ_APPRENTICESHIP,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, Arizona statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "Arizona long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=AZ" },
    AZ_ROC,
    AZ_ROC_DUAL,
    AZ_ROC_SOLAR,
    AZ_JTED,
    AZ_APPRENTICESHIP,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

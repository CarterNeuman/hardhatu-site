// Nevada state guide. HIDDEN until launch (see HIDDEN_STATE_GUIDES in
// lib/state-guides.ts). State-neutral trade text comes from trade-base.ts;
// everything here is Nevada-specific and sourced.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, national, UA_669, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "Nevada";

const NV_NSCB: SourceRef = { label: "Nevada State Contractors Board, licensing classifications (NAC 624)", url: "https://www.leg.state.nv.us/NAC/NAC-624.html" };
const NV_RENO_CARDS: SourceRef = { label: "City of Reno, Journeyman Electrician and Plumber certificate program", url: "https://www.reno.gov/government/departments/development-services/building-permits/electrical-plumbing-journeyman-cards" };
const NV_CLARK_ELECTRICAL: SourceRef = { label: "Clark County electrician ID card program (ICC exam tiers)", url: "https://www.iccsafe.org/wp-content/uploads/CO_NV-ClarkCounty.pdf" };
const NV_PV: SourceRef = { label: "Nevada OSHA, Photovoltaic Installer's License", url: "https://dir.nv.gov/OSHA/PV/" };
const NV_ELEVATOR: SourceRef = { label: "Nevada Division of Industrial Relations, Mechanical Compliance Section, elevator certification (NAC 455C)", url: "https://www.leg.state.nv.us/nac/NAC-455C.html" };
const NV_CE: SourceRef = { label: "College of Southern Nevada, CTE College Credit", url: "https://www.csn.edu/cte" };
const NV_PROMISE: SourceRef = { label: "Nevada Promise Scholarship (College of Southern Nevada)", url: "https://www.csn.edu/promise" };
const NV_APPRENTICESHIP: SourceRef = { label: "Nevada State Apprenticeship Council, Office of the Labor Commissioner", url: "https://labor.nv.gov/Wages/Nevada_State_Apprenticeship_Council/" };

const nvClass = (code: string, name: string) => ({ label: `Nevada State Contractors Board, ${code} ${name} classification`, url: NV_NSCB.url } as SourceRef);
const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const nvBusinessNote =
  "NSCB licenses the business; its qualifying individual has to show experience and pass a trade exam, but the workers on the crew don't need their own license.";

export const NEVADA: StateGuide = {
  locationHints: { zip3: [[890, 891], [893, 895], [897, 898]], cities: ["Las Vegas", "Henderson", "North Las Vegas", "Reno", "Sparks", "Carson City", "Elko"] },
  slug: "nevada",
  code: "NV",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "Nevada long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=NV",
  },
  intro:
    "A field guide to 25 construction trades in Nevada: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 81,300 people in Nevada, with carpenters (about 17,150) and laborers (about 14,800) the two largest trades.",
    "The Nevada State Contractors Board (NSCB) licenses construction businesses statewide by classification, not individual workers, for almost every trade on this page.",
    "Elevator mechanics and solar installers are the two genuine exceptions: each has an individual state license (elevator mechanics through the Division of Industrial Relations, solar installers through Nevada OSHA's Photovoltaic Installer's License for the wiring work).",
    "Clark County and the City of Reno each run their own individual journeyman electrician card on top of the statewide business license, local layers that don't exist almost anywhere else in the state; Reno also requires its own individual journeyman plumber card.",
    "Solar installer is projected to grow 127% in Nevada, by far the fastest of any trade on this page; the next-fastest with real Nevada-specific data is tile setter at 18%.",
  ],
  costMarker: { label: "Nevada Promise Scholarship", value: "$0", note: "a last-dollar scholarship that covers tuition and mandatory fees, for up to 3 years, at Nevada's community colleges for recent high school graduates (and some adult learners) enrolled in an eligible degree or certificate program, including many trades certificate tracks" },
  licensingOverview:
    "Nevada licenses construction businesses, not individual tradesworkers, through the Nevada State Contractors Board (NSCB), which issues dozens of specialty classification codes (Class A for general engineering, Class B for general building, Class C for specialty trades like C-2 Electrical or C-1 Plumbing and Heating) under NRS/NAC Chapter 624. For nearly every trade on this page, that business-level license is the only state requirement; there's no individual journeyman or master exam. Two trades are genuine exceptions. Elevator mechanics carry an individual state certificate from the Division of Industrial Relations' Mechanical Compliance Section. Solar installers need an individual Photovoltaic Installer's License from Nevada OSHA to do the electrical connection, wiring or grounding work on a PV system, on top of whatever business license the solar company holds. On top of all that, a couple of local governments layer their own individual card requirements for electricians specifically: Clark County (the Las Vegas area) runs its own Journeyman, Master, Residential, Sign and Low-Voltage electrician card system, and the City of Reno requires its own individual Journeyman Electrician certificate (and a Journeyman Plumber certificate) to work inside city limits. Neither is a statewide credential, and most of the rest of Nevada has no individual electrician or plumber card requirement at all, so where you work in Nevada can change what credential you personally need, even though the business-level NSCB license applies everywhere.",
  overtimeNote:
    "Most of these jobs pay by the hour, and federal law requires time-and-a-half for hourly workers past 40 hours in a week. Overtime is common across these trades, and the pay figures on this page leave it out, so many workers earn more than shown. How much depends on the employer, the season and the project.",
  overtimeSource: { label: "U.S. Department of Labor, overtime pay under the Fair Labor Standards Act", url: "https://www.dol.gov/agencies/whd/overtime" },
  safety: {
    note:
      "Every one of these trades has real physical risk, and the industry takes it seriously: many employers and training programs start new workers with OSHA 10 safety training, and OSHA requires fall protection at 6 feet on construction sites. Falls are the leading cause of death in construction, 389 of 1,034 construction deaths in 2024.",
    source: { label: "OSHA Fall Prevention Campaign (BLS 2024 data)", url: "https://www.osha.gov/stop-falls" },
  },
  business: {
    lead:
      "Owning your own shop is a real path in every one of these trades, and it's how some tradespeople earn far more than any wage on this page. It's also where the most risk lives.",
    upside: [
      "Owners set their own prices and schedules. The pay figures on this page leave out the self-employed entirely, so they say nothing about what owners earn.",
      "Since Nevada licenses the business rather than each worker, an experienced tradesperson who qualifies as a license's responsible individual can start a company without every future hire needing their own state exam.",
      "Nevada's fast-growing Las Vegas and Reno metro areas mean steady construction demand for a well-run shop.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "NSCB's bonding, insurance and experience requirements for a specialty contractor license are real upfront costs before a business can legally bid its own jobs.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then qualify as a license's responsible individual and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      NV_NSCB,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([14800, 17050, 15, 1480]),
      stateLicense: "none",
      licenseSummary: "Nevada has no license, individual or business, specifically for construction laborers; laborers work under whatever NSCB license the hiring contractor holds. It's one of the two largest trades on this page.",
      licenseAgency: NV_NSCB,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships.")],
    }),
    t("electrician", {
      outlook: ol([8980, 10510, 17, 980]),
      stateLicense: "contractor",
      licenseSummary:
        "Nevada licenses electrical contracting businesses statewide through NSCB's C-2 classification, but issues no individual electrician license of its own. Two local governments layer their own individual card on top of that: Clark County runs its own Journeyman, Master, Residential, Sign and Low-Voltage electrician card system, and the City of Reno requires its own Journeyman Electrician certificate to work inside city limits. Most of the rest of the state has no individual card requirement at all.",
      licenseSteps: [
        { title: "No statewide individual license", detail: "Nevada licenses electrical contracting businesses statewide (NSCB's C-2 classification) but doesn't issue an individual electrician license of its own." },
        { title: "Local journeyman/master card, where required", detail: "Clark County's own card system runs Journeyman and Master Electrician tiers, plus Residential, Sign and Low-Voltage tracks, each with its own renewal and continuing-education requirements. The City of Reno separately requires its own individual Journeyman Electrician certificate to work inside city limits. Outside those jurisdictions, there's no individual electrician card requirement found." },
      ],
      licenseAgency: nvClass("C-2", "Electrical Contracting"),
      training: [
        { name: "IBEW Local 357 (Las Vegas) / IBEW Local 401 (Reno)", kind: "union", where: "Las Vegas serves Southern Nevada, Reno serves Northern Nevada", detail: "Joint apprenticeship training for electricians, split between the two locals by region.", url: "https://ibew357.net/" },
      ],
    }),
    t("equipment-operator", {
      outlook: ol([5630, 6270, 11, 540]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual operator license; excavating and grading businesses need an NSCB Class A general engineering classification.",
      licenseAgency: nvClass("A", "General Engineering"),
      businessNote: nvBusinessNote,
      training: [{ name: "Operating Engineers Local 12 (south) / Local 3 (north)", kind: "union", where: "North Las Vegas serves Southern Nevada, Reno and Elko serve Northern Nevada", detail: "Heavy equipment operator apprenticeships, split between the two locals by region.", url: "https://www.oe3.org/nevada-training/" }],
    }),
    t("welder", {
      outlook: ol([2270, 2660, 17, 280]),
      stateLicense: "none",
      licenseSummary: "Nevada has no license for welders; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: NV_NSCB,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([4390, 5020, 14, 450]),
      stateLicense: "contractor",
      licenseSummary:
        "Nevada does not license HVAC technicians individually. A business needs NSCB's C-21 Refrigeration and Air-Conditioning classification (or the HVAC subclass of the C-1 Plumbing and Heating classification for a combined shop). A technician handling refrigerants still needs the federal EPA Section 608 certification.",
      licenseSteps: [
        { title: "No individual state license", detail: "Nevada does not license HVAC technicians individually. A business needs NSCB's C-21 classification, and anyone handling refrigerants still needs the federal EPA Section 608 certification." },
      ],
      licenseAgency: nvClass("C-21", "Refrigeration and Air-Conditioning"),
      training: [LEARN_ON_JOB("HVAC contractors")],
    }),
    t("carpenter", {
      outlook: ol([17150, 19180, 12, 1490]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual carpenter license; carpentry businesses need NSCB's C-3 Carpentry, Maintenance and Minor Repairs classification. It's the largest trade on this page.",
      licenseAgency: nvClass("C-3", "Carpentry, Maintenance and Minor Repairs"),
      businessNote: nvBusinessNote,
      training: [{ name: "Carpenters JATC Southern Nevada (Las Vegas) / Northern Nevada (Reno)", kind: "union", where: "Las Vegas and Reno", detail: "Carpentry apprenticeships, split between the two regional training centers.", url: "https://www.carpentersunion.org/" }],
    }),
    t("plumber", {
      outlook: ol([5670, 6230, 10, 540]),
      stateLicense: "contractor",
      licenseSummary:
        "Nevada does not license plumbers individually statewide; plumbing and heating businesses need NSCB's C-1 classification. The City of Reno is the one confirmed exception, requiring its own individual Journeyman Plumber certificate to work inside city limits; Clark County's individual-card system, confirmed for electricians, doesn't appear to extend to plumbers.",
      licenseSteps: [
        { title: "No statewide individual license", detail: "Nevada licenses plumbing and heating businesses statewide (NSCB's C-1 classification) but doesn't issue an individual plumber license of its own." },
        { title: "Local journeyman card, where required", detail: "The City of Reno requires its own individual Journeyman Plumber certificate to work inside city limits. No similar requirement was confirmed for Clark County or the rest of the state." },
      ],
      licenseAgency: nvClass("C-1", "Plumbing and Heating Contracting"),
      businessNote: "A plumbing and heating business needs NSCB's C-1 classification; HVAC, gas piping and several other related scopes fall under C-1's own subclasses rather than a separate license.",
      training: [{ name: "Plumbers Local 525 (south) / Local 350 (north)", kind: "union", where: "Las Vegas serves Southern Nevada, Sparks serves Northern Nevada", detail: "Plumber, pipefitter and HVAC/refrigeration apprenticeships, split between the two locals by region.", url: "https://ualocal525.org/" }],
      payNote: "BLS counts plumbers, pipefitters and steamfitters as one occupation, so these pay and job numbers include pipefitters and sprinkler fitters.",
    }),
    t("painter", {
      outlook: ol([4850, 5330, 10, 440]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual painter license; painting and decorating businesses need NSCB's C-4 classification.",
      licenseAgency: nvClass("C-4", "Painting and Decorating"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([3080, 3330, 8, 240]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual concrete finisher license; concrete businesses need NSCB's C-5 classification.",
      licenseAgency: nvClass("C-5", "Concrete Contracting"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([3430, 3760, 10, 280]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no single dedicated drywall classification; the work is split across NSCB's C-3e, C-4e and C-17c subclasses depending on scope, with no individual license either way.",
      licenseAgency: nvClass("C-3e / C-4e / C-17c", "Drywall-related subclasses"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      stateLicense: "worker-certification",
      licenseSummary:
        "Nevada licenses elevator mechanics individually through the Division of Industrial Relations' Mechanical Compliance Section, one of the two trades on this page (besides solar) with a genuine individual state license. Nevada publishes no state-specific job count for elevator mechanics; nationally the occupation is projected to grow 5%.",
      licenseSteps: [
        { title: "Elevator certificate", detail: "Qualify through a recognized apprenticeship or formal training program, or through 6,000-12,000 hours of documented experience (the exact hours depend on how much relevant coursework or QEI certification you also have). Certificates can be scope-restricted (for example, to private-residence elevators only) and must be renewed annually." },
      ],
      licenseAgency: NV_ELEVATOR,
      training: [{ name: "Elevator Constructors Local 18 (Las Vegas)", kind: "union", where: "Las Vegas; the nearest Northern Nevada local is based in San Francisco", detail: "Elevator constructor apprenticeship through NEIEP. Reno-area apprentices may need to travel, since there's no dedicated Northern Nevada local.", url: "https://www.neiep.org/elevator-apprenticeship-recruitment-opportunities" }],
    }),
    t("flooring-installer", {
      outlook: ol([420, 480, 15, 40]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual flooring license; flooring businesses need NSCB's C-16 Finishing Floors classification.",
      licenseAgency: nvClass("C-16", "Finishing Floors"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([570, 610, 7, 50]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual glazier license; glass and glazing businesses need NSCB's C-8 classification.",
      licenseAgency: nvClass("C-8", "Glass and Glazing Contracting"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Glazing contractors")],
    }),
    t("insulation-installer", {
      outlook: ol([300, 330, 8, 30]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no single dedicated insulation classification; the work is split across NSCB's C-3c, C-15c and C-1c subclasses depending on where the insulation goes, with no individual license either way.",
      licenseAgency: nvClass("C-3c / C-15c / C-1c", "Insulation-related subclasses"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
    }),
    t("ironworker", {
      outlook: ol([1070, 1220, 14, 100]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual ironworker license; structural steel and reinforcing businesses need NSCB's C-14 Steel Reinforcing and Erection classification, which explicitly covers connected welding and rigging work.",
      licenseAgency: nvClass("C-14", "Steel Reinforcing and Erection"),
      businessNote: nvBusinessNote,
      training: [{ name: "Ironworkers Local 416 / Local 433 (south) / Local 118 (north)", kind: "union", where: "Henderson serves Southern Nevada, Reno (tied to Sacramento) serves Northern Nevada", detail: "Structural and reinforcing ironworker apprenticeships, split between locals by region.", url: "https://www.ironworkers.org/" }],
    }),
    t("mason", {
      outlook: ol([1240, 1340, 8, 100]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual mason license; masonry businesses need NSCB's C-18 classification.",
      licenseAgency: nvClass("C-18", "Masonry"),
      businessNote: nvBusinessNote,
      training: [{ name: "Bricklayers and Tile Setters Local 13 (\"Nevada Brick and Tile JATC\")", kind: "union", where: "Las Vegas and Reno, genuinely statewide", detail: "Masonry and tile-setting apprenticeships through a single local with offices in both regions.", url: "https://www.bacweb.org/" }],
    }),
    t("millwright", {
      outlook: ol([130, 140, 11, 10]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no dedicated millwright classification; industrial-machinery installation closest fits NSCB's C-33 classification. It's the smallest trade on this page.",
      licenseAgency: nvClass("C-33", "Installing Industrial Machinery"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Industrial and millwright contractors")],
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary: "Nevada licenses pipefitters under the same C-1 Plumbing and Heating classification as plumbers; there's no separate pipefitter-only license.",
      licenseAgency: nvClass("C-1", "Plumbing and Heating Contracting"),
      training: [{ name: "Plumbers Local 525 (south) / Local 350 (north)", kind: "union", where: "Las Vegas serves Southern Nevada, Sparks serves Northern Nevada", detail: "Plumber and pipefitter apprenticeships, split between the two locals by region.", url: "https://ualocal525.org/" }],
      payNote: "Nevada's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      outlook: ol([1360, 1470, 9, 120]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual plasterer license; lathing and plastering businesses need NSCB's C-17 classification, which explicitly covers stucco and fireproofing of structural members.",
      licenseAgency: nvClass("C-17", "Lathing and Plastering"),
      businessNote: nvBusinessNote,
      training: [{ name: "Cement Masons & Plasterers Local 797", kind: "union", where: "Sparks and Las Vegas, genuinely statewide", detail: "Plastering apprenticeships through a single local with offices in both regions.", url: "https://opcmia.org/" }],
    }),
    t("roofer", {
      outlook: ol([2610, 2900, 11, 220]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual roofer license; roofing and siding businesses need NSCB's C-15 classification.",
      licenseAgency: nvClass("C-15", "Roofing and Siding"),
      businessNote: nvBusinessNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([1220, 1420, 16, 120]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no single dedicated sheet metal classification; the work is split across NSCB's C-1e, C-21c, C-13 and related subclasses depending on application, with no individual license either way.",
      licenseAgency: nvClass("C-1e / C-21c / C-13", "Sheet metal-related subclasses"),
      businessNote: nvBusinessNote,
      training: [{ name: "Sheet Metal Local 88 (south) / Local 26 (north)", kind: "union", where: "Las Vegas serves Southern Nevada, Sparks serves Northern Nevada", detail: "Sheet metal worker apprenticeships, split between the two locals by region.", url: "https://www.smart-union.org/" }],
    }),
    t("solar-installer", {
      outlook: ol([170, 400, 127, 50]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Nevada is the rare state that licenses solar installers on both levels: Nevada OSHA requires an individual Photovoltaic Installer's License for anyone doing the electrical connection, wiring, grounding or repair work on a PV system, and the business itself also needs NSCB's C-37 Solar Contracting classification (or the photovoltaics subclass of the Electrical Contracting license). At 127% growth, it's by far the fastest-growing trade on this page.",
      licenseSteps: [
        { title: "Photovoltaic Installer's License", detail: "A proctored exam (70% to pass, based on a standard PV systems textbook) through NV OSHA's Las Vegas or Reno office. $25 a year, renewed annually without a retest if renewed on time. Site prep, trenching and inspection-only work are exempt." },
      ],
      licenseAgency: NV_PV,
      businessNote: "The installing business also needs NSCB's C-37 Solar Contracting classification (or the photovoltaics subclass of its Electrical Contracting license), on top of each installer's own individual license.",
      training: [LEARN_ON_JOB("Solar installation contractors")],
    }),
    t("sprinkler-fitter", {
      stateLicense: "contractor",
      licenseSummary:
        "Nevada does not license fire sprinkler installers individually. A business needs NSCB's C-41a Automatic Fire Sprinklers classification, part of its Fire Protection Contracting license. Any NICET certification an installer holds is an employer or industry credential, not a state requirement.",
      licenseSteps: [
        { title: "No individual installer license", detail: "Nevada does not license fire sprinkler installers individually; the business holds NSCB's C-41a classification." },
      ],
      licenseAgency: nvClass("C-41a", "Automatic Fire Sprinklers"),
      businessNote: "A fire protection business needs NSCB's C-41 Fire Protection Contracting license (subclass C-41a for automatic sprinklers).",
      training: [{ ...UA_669, detail: "UA Local 669 Road Sprinkler Fitters train apprentices at the Nevada Training Center in North Las Vegas, serving the whole state." }],
      payNote: "Nevada's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      outlook: ol([1950, 2290, 18, 180]),
      stateLicense: "contractor",
      licenseSummary: "Nevada has no individual tile setter license; tiling businesses need NSCB's C-20 classification, separate from masonry work on new surfaces.",
      licenseAgency: nvClass("C-20", "Tiling"),
      businessNote: nvBusinessNote,
      training: [{ name: "Bricklayers and Tile Setters Local 13 (\"Nevada Brick and Tile JATC\")", kind: "union", where: "Las Vegas and Reno, genuinely statewide", detail: "Tile-setting apprenticeships through the same local that trains masons.", url: "https://www.bacweb.org/" }],
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: "Nevada folds waterproofing explicitly into NSCB's C-15d subclass, under the same Roofing and Siding classification as roofers.",
      licenseAgency: nvClass("C-15d", "Waterproofing"),
      businessNote: nvBusinessNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in Nevada or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "CTE College Credit (College of Southern Nevada)",
      detail: "High schoolers in an approved dual-enrollment pathway who complete CSN's Building Trades in Construction Technology sequence (Building Trades I and II) earn free college credit toward CONS 133B - Basic Construction Skills, with optional add-ons for an EPA card, OSHA certification, and First Aid/CPR. Requires a minimum 3.0 GPA and passing both a state end-of-program assessment and a state workplace readiness assessment.",
      source: NV_CE,
    },
  ],
  adults: [
    {
      title: "Nevada Promise Scholarship",
      detail: "A last-dollar scholarship covering tuition and mandatory fees not already covered by other aid, for up to 3 years, for Nevada residents and recent Nevada high school graduates enrolling full-time in an eligible degree or certificate of achievement program at a Nevada community college right after graduation.",
      source: NV_PROMISE,
    },
    {
      title: "Nevada State Apprenticeship Council",
      detail: "Registers union and non-union apprenticeship programs statewide; adults generally need to be 18 or older with a high school diploma or equivalent and apply directly to a specific program's joint apprenticeship committee.",
      source: NV_APPRENTICESHIP,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, Nevada statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "Nevada long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=NV" },
    NV_NSCB,
    NV_RENO_CARDS,
    NV_CLARK_ELECTRICAL,
    NV_PV,
    NV_ELEVATOR,
    NV_CE,
    NV_PROMISE,
    NV_APPRENTICESHIP,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

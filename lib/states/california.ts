// California state guide (published).
// State-neutral trade text comes from trade-base.ts; everything here is California-specific and sourced.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, NEIEP, UA_669, national, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "California";

const CA_CSLB: SourceRef = { label: "California Contractors State License Board (CSLB), license classifications", url: "https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/" };
const CA_ECP: SourceRef = { label: "California DIR, Electrician Certification Program", url: "https://www.dir.ca.gov/dlse/ecu/elecat.html" };
const CA_ECP_LAW: SourceRef = { label: "California Labor Code Section 108.2, electrician certification", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=108.2" };
const CA_ELEVATOR: SourceRef = { label: "California DIR, Division of Occupational Safety and Health, Elevator Certification", url: "https://www.dir.ca.gov/dosh/ElevatorCertification.html" };
const CA_SPRINKLER: SourceRef = { label: "California Code of Regulations, Title 19, Section 939, Fire Sprinkler Fitter Certification", url: "https://law.cornell.edu/regulations/california/19-CCR-939" };
const CA_NO_LICENSE: SourceRef = { label: "CSLB, who needs a contractor license in California", url: "https://www.cslb.ca.gov/Consumers/Hire_A_Contractor/Why_Hire_A_Licensed_Contractor.aspx" };
const CA_DAS: SourceRef = { label: "California DIR, Division of Apprenticeship Standards", url: "https://www.dir.ca.gov/das/" };
const CA_CCAP: SourceRef = { label: "California Department of Education, College and Career Access Pathways (CCAP) dual enrollment", url: "https://www.cde.ca.gov/ci/gs/hs/duenconstgs.asp" };
const CA_CCPG: SourceRef = { label: "California Community Colleges, California College Promise Grant", url: "https://www.cccco.edu/Students/Support-Services/Paying-for-College/California-College-Promise-Grant" };

const caClass = (code: string, name: string) => ({ label: `California CSLB, Class ${code} ${name}`, url: CA_CSLB.url } as SourceRef);
const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const caBusinessNote =
  "CSLB licenses the business; its qualifying individual has to document four years of journey-level experience and pass a trade exam plus the Law and Business exam, but the workers on the crew don't need their own CSLB license.";

export const CALIFORNIA: StateGuide = {
  locationHints: { zip3: [[900, 961]], cities: ["Los Angeles", "San Diego", "San Jose", "San Francisco", "Fresno", "Sacramento", "Long Beach", "Oakland", "Bakersfield", "Riverside"] },
  slug: "california",
  code: "CA",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "California long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=CA",
  },
  intro:
    "A field guide to 25 construction trades in California: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 710,000 people in California, the most of any state on this site, with carpenters (about 138,400) the largest single trade and laborers (about 120,100) close behind.",
    "Almost every trade here needs a CSLB business license, but three trades also carry a separate, individual state credential from a different agency entirely: electricians (DIR's Electrician Certification Program), elevator mechanics (Cal/OSHA's Elevator Unit) and commercial fire sprinkler fitters (the State Fire Marshal). Plumbers and HVAC technicians, by contrast, have no individual state credential at all.",
    "Solar installer is projected to grow 42% in California, far ahead of any other trade on this page, and California has its own dedicated solar contractor license (C-46), separate from electrical.",
    "California doesn't use \"journeyman\" or \"master\" titles for electricians the way most states do. Instead, DIR certifies a General Electrician (or a narrower specialty, like Residential Electrician) who can work for a C-10 contractor; the business license and the individual certification are two separate systems that work side by side.",
    "Washington and Oregon are both part of this release's Pacific/West Coast batch; several trades elsewhere in that batch are shrinking, but in California almost every trade on this page is still projected to grow.",
  ],
  costMarker: { label: "California College Promise Grant", value: "$0", note: "the California College Promise Grant waives the standard $46-per-unit enrollment fee at any California community college for eligible state residents, which covers most community college certificate programs in these trades" },
  licensingOverview:
    "California licenses construction businesses, not individual tradesworkers, for most of the trades on this page, through the Contractors State License Board (CSLB). CSLB issues more than 40 separate Class C specialty classifications, one business license per trade (C-10 Electrical, C-36 Plumbing, C-20 HVAC, C-5 Framing, and so on), each requiring the business's qualifying individual to document four years of journey-level experience and pass a trade exam plus a Law and Business exam. Three trades are the exception, and each is licensed a different way: electricians also need an individual DIR certification (the Electrician Certification Program) to work for a C-10 contractor; elevator mechanics also need an individual Cal/OSHA certification (a Certified Competent Conveyance Mechanic card) layered on top of the C-11 business license; and fire sprinkler fitters doing commercial or multi-family work also need an individual certification from the State Fire Marshal. Plumbers and HVAC technicians, despite the physical and safety risk of the work, have no individual state license at all beyond the business-level C-36 or C-20/C-38.",
  overtimeNote:
    "Most of these jobs pay by the hour, and federal law requires time-and-a-half for hourly workers past 40 hours in a week. Overtime is common across these trades, and the pay figures on this page leave it out, so many workers earn more than shown. How much depends on the employer, the season and the project.",
  overtimeSource: { label: "U.S. Department of Labor, overtime pay under the Fair Labor Standards Act", url: "https://www.dol.gov/agencies/whd/overtime" },
  safety: {
    note:
      "Every one of these trades has real physical risk, and the industry takes it seriously: many employers and training programs start new workers with OSHA 10 safety training, and Cal/OSHA requires fall protection at 7.5 feet on most California construction sites, stricter than the federal 6-foot rule. Falls are the leading cause of death in construction nationally, 389 of 1,034 construction deaths in 2024.",
    source: { label: "Cal/OSHA fall protection standard; OSHA Fall Prevention Campaign (BLS 2024 data)", url: "https://www.osha.gov/stop-falls" },
  },
  business: {
    lead:
      "Owning your own shop is a real path in every one of these trades, and it's how some tradespeople earn far more than any wage on this page. It's also where the most risk lives.",
    upside: [
      "Owners set their own prices and schedules. The pay figures on this page leave out the self-employed entirely, so they say nothing about what owners earn.",
      "Since California licenses the business rather than each worker in most trades, an experienced tradesperson who qualifies as a license's responsible party can start a company without every future hire needing their own state exam.",
      "California's size means steady construction demand almost everywhere, from the big coastal metros to fast-growing inland cities.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "CSLB's bonding, insurance and experience requirements, and California's generally higher cost of doing business, are real upfront costs before a shop can legally bid its own jobs.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then qualify as a license's responsible party and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      CA_CSLB,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([120100, 132300, 10, 11150]),
      stateLicense: "none",
      licenseSummary: "California has no license, individual or business, specifically for construction laborers; laborers work under whatever CSLB license the hiring contractor holds. It's the second-largest trade on this page.",
      licenseAgency: CA_NO_LICENSE,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships through California LiUNA locals.")],
    }),
    t("electrician", {
      outlook: ol([81000, 93100, 15, 8650]),
      stateLicense: "worker-certification",
      licenseSummary:
        "California doesn't license electricians by business classification alone. Anyone working as an electrician for a C-10 electrical contractor must hold an individual DIR Electrician Certification (General Electrician, requiring 8,000 hours, or a narrower specialty like Residential Electrician at 4,800 hours), separate from and in addition to the C-10 business license the contractor itself holds. It's the third-largest trade on this page and one of the fastest-growing.",
      licenseSteps: [
        { title: "Electrician trainee", detail: "Register with DIR as an electrician trainee, enroll in a state-approved school, and work under a certified electrician's direct supervision." },
        { title: "Certified electrician", detail: "After the required hours (8,000 for General Electrician; 4,000 to 4,800 for a narrower specialty like Residential Electrician, Fire/Life Safety Technician or Voice Data Video Technician), pass the DIR exam. This certification, not a \"journeyman\" title, is what lets you legally work as an electrician for a C-10 contractor." },
        { title: "C-10 contractor (optional, business)", detail: "Running your own electrical business needs a separate CSLB C-10 license; its qualifying owner-operator doesn't need to separately hold the DIR certification." },
      ],
      licenseAgency: CA_ECP,
      training: [national("IBEW apprenticeship (Local 11, Los Angeles / Local 6, San Francisco / Local 569, San Diego)", "ibew-electrician-apprenticeship", "Joint apprenticeship training for electricians, split among IBEW locals by region.")],
    }),
    t("equipment-operator", {
      outlook: ol([36900, 39500, 7, 3340]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual operator license; excavating and grading businesses need CSLB's A General Engineering classification.",
      licenseAgency: caClass("A", "General Engineering Contractor"),
      businessNote: caBusinessNote,
      training: [national("Operating Engineers Local 3 apprenticeship", "oe-equipment-operator-apprenticeship", "Heavy equipment operator apprenticeships statewide through Operating Engineers Local 3.")],
    }),
    t("welder", {
      outlook: ol([28500, 29400, 3, 2890]),
      stateLicense: "contractor",
      licenseSummary: "California licenses welding businesses, not individual welders: a company contracting welding work needs a CSLB C-60 Welding Contractor license. A welder working as an employee needs no license of their own; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: caClass("C-60", "Welding Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([37400, 42200, 13, 3770]),
      stateLicense: "contractor",
      licenseSummary:
        "California has no individual HVAC technician license, unlike the separate individual certification it requires for electricians. A business needs CSLB's C-20 classification (or C-38 Refrigeration for larger systems). A technician handling refrigerants still needs the federal EPA Section 608 certification, separate from any state license.",
      licenseSteps: [
        { title: "No individual state license", detail: "California does not license HVAC technicians individually. A business needs CSLB's C-20 (or C-38) classification, and anyone handling refrigerants still needs the federal EPA Section 608 certification." },
      ],
      licenseAgency: caClass("C-20", "Warm-Air Heating, Ventilating and Air-Conditioning Contractor"),
      training: [LEARN_ON_JOB("HVAC contractors and community college HVAC programs")],
    }),
    t("carpenter", {
      outlook: ol([138400, 147200, 6, 11040]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual carpenter license; framing and rough carpentry businesses need CSLB's C-5 classification, and finish carpentry and cabinet work falls under the separate C-6 classification. It's the largest trade on this page.",
      licenseAgency: caClass("C-5", "Framing and Rough Carpentry Contractor"),
      businessNote: caBusinessNote,
      training: [national("Carpenters union apprenticeship", "ubc-carpenters-apprenticeship", "Carpentry apprenticeships through the Northern and Southern California Regional Councils of Carpenters.")],
    }),
    t("plumber", {
      outlook: ol([52300, 56800, 9, 4870]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual plumber license, unlike its electrician certification program; plumbing businesses need CSLB's C-36 classification.",
      licenseSteps: [
        { title: "No individual state license", detail: "California does not license plumbers individually, unlike electricians. A business needs CSLB's C-36 classification." },
      ],
      licenseAgency: caClass("C-36", "Plumbing Contractor"),
      businessNote: "A plumbing business needs CSLB's C-36 classification; boilers, hot-water heating and steam fitting fall under the separate C-4 classification rather than C-36 itself.",
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through California UA locals.")],
      payNote: "BLS counts plumbers, pipefitters and steamfitters as one occupation, so these pay and job numbers include pipefitters.",
    }),
    t("painter", {
      outlook: ol([58100, 61200, 5, 4890]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual painter license; painting businesses need CSLB's C-33 Painting and Decorating classification.",
      licenseAgency: caClass("C-33", "Painting and Decorating Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([29200, 30100, 3, 2070]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual concrete finisher license; concrete businesses need CSLB's C-8 classification.",
      licenseAgency: caClass("C-8", "Concrete Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([34000, 35700, 5, 2590]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual drywall license; drywall businesses need CSLB's C-9 classification.",
      licenseAgency: caClass("C-9", "Drywall Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      outlook: ol([2000, 2100, 5, 170]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Elevator work in California is licensed on two levels by two different agencies: CSLB issues the C-11 business license, and Cal/OSHA's Division of Occupational Safety and Health (DOSH) separately certifies the individual mechanic as a Certified Competent Conveyance Mechanic (CCCM), plus the company itself as a Certified Qualified Conveyance Company (CQCC).",
      licenseSteps: [
        { title: "C-11 business license", detail: "An elevator company needs CSLB's C-11 Elevator Contractor classification." },
        { title: "DOSH company certification", detail: "The company separately applies to Cal/OSHA's Elevator, Rides and Tramway Unit for a Certified Qualified Conveyance Company (CQCC) certification." },
        { title: "Certified Competent Conveyance Mechanic (CCCM)", detail: "The individual mechanic separately certifies with Cal/OSHA's Elevator Unit, on top of the company's own C-11 and CQCC credentials." },
        { title: "Adjuster or service lead (optional)", detail: "The most experienced mechanics troubleshoot controls and run crews." },
      ],
      licenseAgency: CA_ELEVATOR,
      training: [NEIEP],
    }),
    t("flooring-installer", {
      outlook: ol([5900, 6400, 9, 470]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual flooring license; flooring businesses need CSLB's C-15 Flooring and Floor Covering classification.",
      licenseAgency: caClass("C-15", "Flooring and Floor Covering Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([7700, 8000, 4, 650]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual glazier license; glazing businesses need CSLB's C-17 classification.",
      licenseAgency: caClass("C-17", "Glazing Contractor"),
      businessNote: caBusinessNote,
      training: [national("Glaziers union apprenticeship", "iupat-glaziers-apprenticeship", "Glazier apprenticeships through California IUPAT glaziers locals.")],
    }),
    t("insulation-installer", {
      outlook: ol([3200, 3300, 3, 270]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual insulation license; insulation businesses need CSLB's C-2 Insulation and Acoustical classification.",
      licenseAgency: caClass("C-2", "Insulation and Acoustical Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
    }),
    t("ironworker", {
      outlook: ol([7300, 7700, 6, 620]),
      stateLicense: "contractor",
      licenseSummary: "California splits ironwork into two classifications: structural steel erection needs CSLB's C-51 classification, and rebar and reinforcing steel needs the separate C-50 classification.",
      licenseAgency: caClass("C-51", "Structural Steel Contractor"),
      businessNote: "Structural steel erection needs CSLB's C-51 classification; reinforcing bar and mesh work needs the separate C-50 classification.",
      training: [national("Ironworkers union apprenticeship", "iron-workers-apprenticeship", "Structural and reinforcing ironworker apprenticeships through California ironworkers locals.")],
    }),
    t("mason", {
      outlook: ol([5300, 5600, 6, 410]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual mason license; masonry businesses need CSLB's C-29 classification.",
      licenseAgency: caClass("C-29", "Masonry Contractor"),
      businessNote: caBusinessNote,
      training: [national("Bricklayers union (BAC) apprenticeship", "bac-bricklayers-apprenticeship", "Masonry apprenticeships through California BAC locals.")],
    }),
    t("millwright", {
      outlook: ol([2300, 2300, 0, 210]),
      stateLicense: "contractor",
      licenseSummary:
        "California has no classification dedicated to millwrights; industrial-machinery installation generally gets covered under CSLB's A General Engineering classification or whichever specialty classification matches the equipment involved. It's one of the smallest trades on this page, just above elevator technicians.",
      licenseAgency: CA_CSLB,
      businessNote: caBusinessNote,
      training: [national("Millwrights union apprenticeship", "ubc-millwright-apprenticeship", "Millwright apprenticeships through California carpenters and millwrights locals.")],
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary: "California licenses industrial and commercial pipefitting under CSLB's C-4 Boiler, Hot-Water Heating and Steam Fitting classification, separate from the C-36 Plumbing classification that covers plumbers.",
      licenseAgency: caClass("C-4", "Boiler, Hot Water Heating and Steam Fitting Contractor"),
      businessNote: caBusinessNote,
      training: [national("UA Plumbers and Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships through California UA locals.")],
      payNote: "California's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      outlook: ol([7800, 8200, 5, 630]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual plasterer license; plastering and stucco businesses need CSLB's C-35 Lathing and Plastering classification.",
      licenseAgency: caClass("C-35", "Lathing and Plastering Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Plastering and stucco contractors")],
    }),
    t("roofer", {
      outlook: ol([26400, 28200, 7, 2050]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual roofer license; roofing businesses need CSLB's C-39 classification.",
      licenseAgency: caClass("C-39", "Roofing Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([9100, 9600, 6, 790]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual sheet metal license; sheet metal businesses need CSLB's C-43 classification.",
      licenseAgency: caClass("C-43", "Sheet Metal Contractor"),
      businessNote: caBusinessNote,
      training: [national("Sheet Metal Workers (SMART) apprenticeship", "smart-sheet-metal-apprenticeship", "Sheet metal worker apprenticeships through California SMART locals.")],
    }),
    t("solar-installer", {
      outlook: ol([6900, 9800, 42, 990]),
      stateLicense: "contractor",
      licenseSummary:
        "California has a contractor license dedicated to solar specifically: CSLB's C-46 classification, adopted in 1983, covers thermal and photovoltaic solar installation, maintenance and repair. A business can also do solar work under its existing C-10 Electrical, C-36 Plumbing, C-4 Boiler or C-53 Pool license, limited to that license's own scope. At 42% growth, it's by far the fastest-growing trade on this page.",
      licenseAgency: caClass("C-46", "Solar Contractor"),
      businessNote: "A dedicated C-46 Solar Contractor license exists, or a business can do solar work under its existing C-10, C-36, C-4 or C-53 license, limited to that license's own scope.",
      training: [LEARN_ON_JOB("Solar installation contractors")],
    }),
    t("sprinkler-fitter", {
      stateLicense: "worker-certification",
      licenseSummary:
        "California requires an individual Certified Fire Sprinkler Fitter card from the State Fire Marshal for anyone installing or repairing water-based fire protection systems in commercial or multi-family buildings, on top of the business's own C-16 license. The certification isn't required for one- and two-family residential work performed by a C-16 licensee.",
      licenseSteps: [
        { title: "Fire Sprinkler Fitter Trainee", detail: "Register with the State Fire Marshal and work under a certified fitter's direct supervision while employed by a C-16 contractor." },
        { title: "Certified Fire Sprinkler Fitter", detail: "Complete an approved fire sprinkler fitter apprenticeship (or hold a C-16 license) and obtain the OSFM's Fire Sprinkler Fitter certification card. Required for anyone, including C-16 qualifiers, doing commercial or multi-family work; not required on one- and two-family residential jobs." },
        { title: "C-16 contractor (optional, business)", detail: "Running your own fire protection business needs a separate CSLB C-16 classification." },
      ],
      licenseAgency: CA_SPRINKLER,
      businessNote: "Running a fire protection business needs a CSLB C-16 Fire Protection Contractor license, and its fitters on commercial and multi-family jobs still need their own State Fire Marshal certification cards.",
      training: [UA_669],
      payNote: "California's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      outlook: ol([11100, 12200, 10, 890]),
      stateLicense: "contractor",
      licenseSummary: "California has no individual tile setter license; tile businesses need CSLB's C-54 Ceramic and Mosaic Tile classification.",
      licenseAgency: caClass("C-54", "Ceramic and Mosaic Tile Contractor"),
      businessNote: caBusinessNote,
      training: [LEARN_ON_JOB("Tile contractors")],
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: "California has no classification named specifically for waterproofing; this work generally falls under CSLB's C-39 Roofing classification for roof and deck work, or a broader classification for below-grade work.",
      licenseAgency: caClass("C-39", "Roofing Contractor"),
      businessNote: caBusinessNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in California or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "College and Career Access Pathways (CCAP) dual enrollment",
      detail: "Lets high schools partner with a local community college to offer college-level courses, including construction CTE pathways, right on the high school campus during the school day. Credits count toward both a high school diploma and a college certificate or degree, at no cost to the student.",
      source: CA_CCAP,
    },
  ],
  adults: [
    {
      title: "Division of Apprenticeship Standards (DAS)",
      detail: "California's state apprenticeship agency, inside the Department of Industrial Relations, registers and oversees apprenticeship programs across the trades statewide; apprentices earn wages from day one toward a state-registered credential, with no tuition debt.",
      source: CA_DAS,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, California statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "California long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=CA" },
    CA_CSLB,
    CA_ECP,
    CA_ECP_LAW,
    CA_ELEVATOR,
    CA_SPRINKLER,
    CA_DAS,
    CA_CCAP,
    CA_CCPG,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

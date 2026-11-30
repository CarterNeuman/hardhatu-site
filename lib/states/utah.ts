// Utah state guide. HIDDEN until launch (see HIDDEN_STATE_GUIDES in
// lib/state-guides.ts). State-neutral trade text comes from trade-base.ts;
// everything here is Utah-specific and sourced.

import type { SourceRef, StateGuide, TrainingOption } from "@/lib/state-guides";
import { trade, ol, LEARN_ON_JOB, national, type Spec, type TradeSlug } from "@/lib/states/trade-base";

const S = "Utah";

const UT_CONTRACTING: SourceRef = { label: "Utah DOPL, specialty contractor license classifications", url: "https://commerce.utah.gov/dopl/contracting/apply-for-a-license/specialty-contractor-license/" };
const UT_ELECTRICAL: SourceRef = { label: "Utah DOPL, electrician licensing and exam information", url: "https://commerce.utah.gov/dopl/electrical/exam-information/" };
const UT_PLUMBING: SourceRef = { label: "Utah DOPL, plumber licensing and exam information", url: "https://commerce.utah.gov/dopl/plumbing/exam-information/" };
const UT_HVAC: SourceRef = { label: "Utah DOPL, H100 HVAC Contractor classification (renamed from S350 in 2026)", url: "https://commerce.utah.gov/dopl/contracting/" };
const UT_ELEVATOR: SourceRef = { label: "Utah DOPL, Elevator Mechanic licensing", url: "https://commerce.utah.gov/dopl/elevator-mechanic/apply-for-a-license/" };
const UT_FIRE: SourceRef = { label: "Utah State Fire Marshal, fire sprinkler system technician certification", url: "https://firemarshal.utah.gov/licensing-and-certification/fire-sprinkler-systems/" };
const UT_NO_LICENSE: SourceRef = { label: "Utah Admin. Code R156-55a-301, specialty contractor scope of practice", url: "https://www.law.cornell.edu/regulations/utah/Utah-Admin-Code-R156-55a-301" };
const UT_CE: SourceRef = { label: "Utah System of Higher Education, Concurrent Enrollment Handbook 2025-26", url: "https://ushe.edu/wp-content/uploads/pdf/k-12/ce/2025/CE_Handbook_2025.pdf" };
const UT_TECH_SCHOLARSHIP: SourceRef = { label: "Utah System of Higher Education, Technical Education Scholarship", url: "https://ushe.edu/technical-education-scholarship" };
const UT_APPRENTICESHIP: SourceRef = { label: "Apprenticeship Utah", url: "https://apprenticeship.utah.gov/" };

const UT_ELECTRICAL_ALLIANCE: TrainingOption = {
  name: "Utah Electrical Training Alliance (IBEW Local 354)",
  kind: "union",
  where: "West Jordan, serving the Wasatch Front",
  detail: "The union's own joint apprenticeship program, formerly branded NJATC, training electrical apprentices toward the Journeyman Electrician exam.",
  url: "https://www.ibew354.org/",
};
const UT_OE3: TrainingOption = {
  name: "Operating Engineers Local 3, Utah training center",
  kind: "union",
  where: "Morgan, serving the whole state",
  detail: "Heavy-equipment operator, crane operator, and mechanic training, plus rigging/signal-person and safety certifications.",
  url: "https://www.oe3.org/utah-training/",
};

const t = (slug: TradeSlug, s: Spec) => trade(slug, S, s);
const utSpecialty = (ref: SourceRef, what: string) =>
  `Utah requires a business doing ${what} to hold a ${ref.label.replace("Utah DOPL, ", "")} from DOPL. There's no separate license for the individual workers themselves.`;
const utBusinessNote =
  "DOPL issues the license to the business; its \"qualifying party\" has to show the required experience and, depending on the classification, pass a trade exam, but individual workers on the crew don't need their own license.";

export const UTAH: StateGuide = {
  locationHints: { zip3: [[840, 847]], cities: ["Salt Lake City", "West Jordan", "Sandy", "Ogden", "Provo", "Orem", "St. George", "Logan"] },
  slug: "utah",
  code: "UT",
  name: S,
  lastVerified: "2026-11-30",
  outlookPeriod: "2024 to 2034",
  outlookSource: {
    label: "Utah long-term occupational projections, 2024-2034 (Projections Central, via O*NET)",
    url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=UT",
  },
  intro:
    "A field guide to 25 construction trades in Utah: what they pay here, which ones need a license, and the real, local ways in. Built for school counselors, CTE teachers, parents and students.",
  quickTakeaways: [
    "These trades employ roughly 113,600 people in Utah, with laborers (about 30,000) and carpenters (about 19,000) the two largest trades.",
    "Electricians and plumbers are the only two trades with a genuine individual license in Utah, and each has a real two-by-two ladder: a narrower residential journeyman and master tier, plus a full, unrestricted journeyman and master tier, all through DOPL.",
    "Almost every other trade is licensed at the business level only: DOPL issues a specialty contractor classification (carpentry, masonry, concrete, drywall, roofing, HVAC, fire suppression and more each have their own code), but no individual worker exam.",
    "Solar installer is projected to grow 70% in Utah, by far the fastest of any trade on this page; electrician (22%) and HVAC technician (21%) are the next fastest among trades with real Utah-specific data.",
    "Elevator mechanics are the one specialty trade with an individual license outside electrical and plumbing, through DOPL's own Elevator Mechanic program.",
  ],
  costMarker: { label: "Utah's Concurrent Enrollment", value: "$5", note: "a Utah high schooler can take most dual-enrollment college courses, including many CTE and trades courses, for as little as $5 a credit hour; students who qualify for free or reduced lunch pay that same $5 rate as the standard tier, not a special exception most would miss, and the state estimates it saved students a combined $34.8 million in tuition in one recent year" },
  licensingOverview:
    "Utah licenses nearly every construction trade through the Division of Professional Licensing (DOPL), but most of that licensing happens at the business level, not the individual worker level. Electricians and plumbers are the exceptions: each has a genuine two-by-two ladder of individual licenses, a narrower Residential Journeyman and Residential Master tier for home-only work, and a full, unrestricted Journeyman and Master tier, all requiring documented apprentice hours (or a combination of coursework and hours) plus an exam. Elevator mechanics also carry an individual DOPL license. Every other trade on this page, carpentry, masonry, concrete, drywall and plastering, roofing, HVAC, fire suppression, solar and more, is licensed only at the business level: DOPL issues a specialty contractor classification (its own code, like S220 for carpentry and flooring or S280 for roofing) to the company, and that company's \"qualifying party\" has to show experience and, for most classifications, pass a trade exam, but the workers on the crew don't carry an individual license of their own. HVAC is one specific example of this: Utah has never licensed HVAC technicians individually, only the business, through a classification that was renamed from S350 to H100 in a 2026 rule update. Fire sprinkler work follows the same business-only pattern for installation, though the State Fire Marshal separately certifies individual technicians who inspect and test existing systems (a different job from installing new ones).",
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
      "Since most Utah trades license the business rather than each worker, an experienced tradesperson who qualifies as the license's \"qualifying party\" can start a company without every future hire needing their own state exam.",
      "A fast-growing state like Utah means steady demand for a well-run shop, especially along the Wasatch Front.",
    ],
    risks: [
      "About 1 in 5 new U.S. businesses close in their first year, and only about a third are still open after 10 years. Construction ranks among the industries with the lowest survival rates.",
      "Owners pay for what an employer used to cover: insurance, tools, trucks, health coverage and time off.",
      "DOPL's insurance minimums and bonding/experience requirements for a specialty contractor license are real upfront costs before a business can legally bid its own jobs.",
    ],
    path:
      "The usual route: work for someone else for years, learn the business side (bidding, estimating, insurance), save money, then qualify as a license's responsible party and start small.",
    sources: [
      { label: "BLS: 34.7% of business establishments born in 2013 were still operating in 2023", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
      { label: "BLS: Entrepreneurship and the U.S. economy (survival by industry)", url: "https://www.bls.gov/bdm/entrepreneurship/entrepreneurship.htm" },
      UT_CONTRACTING,
    ],
  },
  trades: [
    t("laborer", {
      outlook: ol([30030, 34140, 14, 2930]),
      stateLicense: "none",
      licenseSummary: "Utah has no license, individual or business, specifically for construction laborers; laborers work under whatever license the hiring contractor holds. It's the single largest trade on this page.",
      licenseAgency: UT_NO_LICENSE,
      training: [national("Laborers union (LiUNA) training", "liuna-laborer-apprenticeship", "Construction craft laborer apprenticeships.")],
    }),
    t("electrician", {
      outlook: ol([12240, 14860, 22, 1420]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Utah licenses electricians individually with a genuine two-by-two ladder: a narrower Residential Journeyman and Residential Master tier for home-only work, and a full, unrestricted Journeyman and Master tier, all through DOPL. At 22% growth, it's one of the faster-growing trades on this page with real Utah-specific data.",
      licenseSteps: [
        { title: "Residential Journeyman Electrician (optional)", detail: "A narrower license limited to residential wiring: about 3,000 hours of residential apprentice experience plus a shorter training program, or 8,000 hours of experience alone, then a written and practical exam." },
        { title: "Journeyman Electrician", detail: "The full, unrestricted license: about 6,000 hours of apprentice experience plus a longer training program, or 16,000 hours of experience alone, then a written and practical exam." },
        { title: "Residential Master Electrician (optional)", detail: "Further supervisory experience as a residential journeyman (less with an accredited engineering degree), then a law and rule exam. Qualifies someone to be the responsible electrician for a residential-only electrical contractor license." },
        { title: "Master Electrician", detail: "Further supervisory experience as a journeyman (less with an accredited engineering degree), then a law and rule exam. Required as the responsible electrician for an unrestricted Electrical Contractor business license." },
      ],
      licenseAgency: UT_ELECTRICAL,
      training: [UT_ELECTRICAL_ALLIANCE],
    }),
    t("equipment-operator", {
      outlook: ol([6430, 7140, 11, 620]),
      stateLicense: "none",
      licenseSummary: "Utah has no license, individual or business, specifically for equipment operators; operators work for a licensed contractor.",
      licenseAgency: UT_NO_LICENSE,
      training: [UT_OE3],
    }),
    t("welder", {
      outlook: ol([4440, 4830, 9, 490]),
      stateLicense: "none",
      licenseSummary: "Utah has no license for welders; employers hire on welding tests and certifications, most often from the American Welding Society (AWS).",
      licenseAgency: UT_NO_LICENSE,
      training: [LEARN_ON_JOB("Welding shops and fabricators")],
    }),
    t("hvac-technician", {
      outlook: ol([5620, 6820, 21, 640]),
      stateLicense: "contractor",
      licenseSummary:
        "Utah has never licensed HVAC technicians individually, only the business, through a classification DOPL renamed from S350 to H100 in a 2026 rule update (new applications after April 20, 2026 use the updated H100 requirements). A technician handling refrigerants still needs the federal EPA Section 608 certification.",
      licenseSteps: [
        { title: "No individual state license", detail: "Utah does not license HVAC technicians individually. A business needs DOPL's H100 HVAC Contractor classification, and anyone handling refrigerants still needs the federal EPA Section 608 certification, which is separate from any state license." },
      ],
      licenseAgency: UT_HVAC,
      training: [LEARN_ON_JOB("HVAC contractors and Utah's technical colleges")],
    }),
    t("carpenter", {
      outlook: ol([18940, 20610, 9, 1570]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification" } as SourceRef, "carpentry and flooring work") + " It's one of the two largest trades on this page.",
      licenseAgency: { label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [national("Carpenters union (UBC) apprenticeship", "ubc-carpenters-apprenticeship", "Carpentry apprenticeships, confirmed active in Utah through the Utah Carpenters and Allied Trades JATC.")],
    }),
    t("plumber", {
      outlook: ol([7300, 8470, 16, 750]),
      stateLicense: "journeyman-and-master",
      licenseSummary:
        "Utah licenses plumbers individually with the same kind of two-by-two ladder as electricians: a narrower Residential Journeyman and Residential Master tier, and a full, unrestricted Journeyman and Master tier, all through DOPL.",
      licenseSteps: [
        { title: "Residential Journeyman Plumber (optional)", detail: "A narrower license limited to residential plumbing: about 6,000 hours of residential apprentice experience plus coursework, or 12,000 hours of experience alone, then a written and practical exam." },
        { title: "Journeyman Plumber", detail: "The full, unrestricted license: about 6,000 hours of apprentice experience plus a longer training program, or 16,000 hours of experience alone, then a written and practical exam." },
        { title: "Residential Master Plumber (optional)", detail: "Further supervisory experience as a residential journeyman, then a law and rule exam. Qualifies someone to be the responsible plumber for a residential-only plumbing contractor license." },
        { title: "Master Plumber", detail: "Further supervisory experience as a journeyman, then a law and rule exam. Required as the responsible plumber for an unrestricted Plumbing Contractor business license." },
      ],
      licenseAgency: UT_PLUMBING,
      businessNote: "A plumbing business needs its own licensed master plumber as the responsible party on its contractor license.",
      training: [national("UA Plumbers & Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships, confirmed active in Utah through the Plumber/Pipefitter JATC program coordinated with Salt Lake Community College.")],
      payNote: "BLS counts plumbers, pipefitters and steamfitters as one occupation, so these pay and job numbers include pipefitters and sprinkler fitters.",
    }),
    t("painter", {
      outlook: ol([4980, 5280, 6, 420]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S270 Drywall, Paint, and Plastering Contractor classification" } as SourceRef, "painting work"),
      licenseAgency: { label: "Utah DOPL, S270 Drywall, Paint, and Plastering Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Painting contractors")],
    }),
    t("concrete-worker", {
      outlook: ol([5710, 6220, 9, 450]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S260 Asphalt and Concrete Contractor classification" } as SourceRef, "concrete work"),
      licenseAgency: { label: "Utah DOPL, S260 Asphalt and Concrete Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Concrete contractors")],
    }),
    t("drywall-installer", {
      outlook: ol([2260, 2360, 5, 170]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S270 Drywall, Paint, and Plastering Contractor classification" } as SourceRef, "drywall work"),
      licenseAgency: { label: "Utah DOPL, S270 Drywall, Paint, and Plastering Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Drywall contractors")],
    }),
    t("elevator-technician", {
      outlook: ol([230, 270, 18, 20]),
      stateLicense: "worker-certification",
      licenseSummary:
        "Utah licenses elevator mechanics individually through DOPL's own Elevator Mechanic program, one of the few trades on this page besides electrical and plumbing with an individual state license.",
      licenseSteps: [
        { title: "Elevator Mechanic license", detail: "Qualify through a recognized elevator-industry training program (such as NEIEP), or through 6,000 hours of documented experience plus a passing score on the Utah Elevator Mechanic Examination. A Temporary Elevator Mechanic license is also available while finishing requirements." },
      ],
      licenseAgency: UT_ELEVATOR,
      training: [national("International Union of Elevator Constructors (IUEC) apprenticeship", "neiep-elevator-apprenticeship", "Elevator constructor apprenticeships through the National Elevator Industry Educational Program (NEIEP).")],
    }),
    t("flooring-installer", {
      outlook: ol([350, 380, 10, 30]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification" } as SourceRef, "flooring work"),
      licenseAgency: { label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Flooring contractors")],
      payNote: "BLS counts this group as floor layers except carpet, wood and tile, so some flooring workers fall in other categories.",
    }),
    t("glazier", {
      outlook: ol([780, 880, 12, 80]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S230 Masonry, Siding, Stucco, Glass, and Rain Gutter Contractor classification" } as SourceRef, "glazing work"),
      licenseAgency: { label: "Utah DOPL, S230 Masonry, Siding, Stucco, Glass, and Rain Gutter Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Glazing contractors")],
    }),
    t("insulation-installer", {
      outlook: ol([360, 370, 3, 30]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S270 Drywall, Paint, and Plastering Contractor classification" } as SourceRef, "insulation work"),
      licenseAgency: { label: "Utah DOPL, S270 Drywall, Paint, and Plastering Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Insulation contractors")],
    }),
    t("ironworker", {
      outlook: ol([1200, 1360, 13, 120]),
      stateLicense: "contractor",
      licenseSummary:
        "Utah has no classification specifically named for ironwork, but DOPL's S220 Carpentry and Flooring Contractor classification explicitly covers construction, placing, tying and welding of metal and steel structures, and businesses doing structural steel or rebar work generally hold it.",
      licenseAgency: { label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [national("Ironworkers union apprenticeship", "iron-workers-apprenticeship", "Structural and reinforcing ironworker apprenticeships, confirmed active in Utah through the Utah Ironworkers JATC.")],
    }),
    t("mason", {
      outlook: ol([2460, 2760, 12, 220]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S230 Masonry, Siding, Stucco, Glass, and Rain Gutter Contractor classification" } as SourceRef, "masonry work"),
      licenseAgency: { label: "Utah DOPL, S230 Masonry, Siding, Stucco, Glass, and Rain Gutter Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [national("Bricklayers union (BAC) apprenticeship", "bac-bricklayers-apprenticeship", "Masonry apprenticeships, confirmed active in Utah through the Bricklayers and Allied Craftworkers JATC.")],
    }),
    t("millwright", {
      outlook: ol([240, 260, 7, 20]),
      stateLicense: "contractor",
      licenseSummary:
        "Utah has no specialty contractor classification specifically for millwrights or industrial-machinery installation; this kind of work is typically covered case by case under DOPL's S700 Limited Scope Contractor classification, or under whatever classification already covers the plant or site. It's the smallest trade on this page with real Utah-specific data.",
      licenseAgency: { label: "Utah DOPL, S700 Limited Scope Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Industrial and millwright contractors")],
    }),
    t("pipefitter", {
      stateLicense: "contractor",
      licenseSummary:
        "Industrial and commercial pipefitting in Utah is generally licensed at the business level under DOPL's S410 Boiler, Pipeline, Wastewater, and Water Conditioner Contractor classification, separate from the individual Journeyman and Master Plumber ladder that covers plumbing specifically. There's no individual pipefitter license.",
      licenseAgency: { label: "Utah DOPL, S410 Boiler, Pipeline, Wastewater, and Water Conditioner Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [national("UA Plumbers & Pipefitters apprenticeship", "ua-plumber-pipefitter-apprenticeship", "Plumbing and pipefitting apprenticeships, confirmed active in Utah through the Plumber/Pipefitter JATC program coordinated with Salt Lake Community College.")],
      payNote: "Utah's BLS projection groups pipefitters with plumbers and sprinkler fitters, so there's no separate pipefitter-only figure.",
    }),
    t("plasterer-stucco-mason", {
      outlook: ol([1370, 1560, 14, 130]),
      stateLicense: "contractor",
      licenseSummary: "Stucco and exterior plaster work in Utah generally falls under DOPL's S230 Masonry, Siding, Stucco, Glass, and Rain Gutter Contractor classification; interior plaster finishing can fall under S270 Drywall, Paint, and Plastering instead, depending on the job. Either way, there's no individual license.",
      licenseAgency: { label: "Utah DOPL, S230 Masonry, Siding, Stucco, Glass, and Rain Gutter Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Plastering and stucco contractors")],
    }),
    t("roofer", {
      outlook: ol([3570, 4120, 15, 320]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S280 Roofing Contractor classification" } as SourceRef, "roofing work"),
      licenseAgency: { label: "Utah DOPL, S280 Roofing Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Roofing contractors")],
    }),
    t("sheet-metal-worker", {
      outlook: ol([1940, 2130, 10, 180]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification" } as SourceRef, "sheet metal work"),
      licenseAgency: { label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [national("Sheet Metal Workers (SMART) apprenticeship", "smart-sheet-metal-apprenticeship", "Sheet metal worker apprenticeships, confirmed active in Utah through SMART Local 312.")],
    }),
    t("solar-installer", {
      outlook: ol([550, 940, 70, 100]),
      stateLicense: "contractor",
      licenseSummary:
        "Utah is one of the few states with a dedicated solar contractor license: DOPL's S202 Solar Photovoltaic Contractor classification covers fabricating, installing and replacing panels and racking, though any wiring governed by the electrical code has to be subcontracted to a licensed electrical contractor. At 70% growth, it's by far the fastest-growing trade on this page.",
      licenseAgency: { label: "Utah DOPL, S202 Solar Photovoltaic Contractor classification", url: UT_CONTRACTING.url },
      businessNote: "Wiring work governed by the electrical code must be subcontracted to a licensed Electrical Contractor; the S202 classification itself doesn't cover that part of the job.",
      training: [LEARN_ON_JOB("Solar installation contractors")],
    }),
    t("sprinkler-fitter", {
      stateLicense: "contractor",
      licenseSummary:
        "Utah does not license fire sprinkler installers individually. A business needs DOPL's S370 Fire Suppression Systems Contractor classification. The State Fire Marshal separately certifies individual Technicians (Technician I/II/III, Master Technician), but only for inspecting and testing existing systems, not for installing new ones, so don't confuse that credential with an installer's license.",
      licenseSteps: [
        { title: "No individual installer license", detail: "Utah does not license fire sprinkler installers individually. The Fire Marshal's Technician certifications cover inspecting and testing existing systems, a different job from installation." },
      ],
      licenseAgency: UT_FIRE,
      businessNote: "A fire suppression business needs DOPL's S370 classification; the separate State Fire Marshal technician certification only applies to people who inspect and test existing systems.",
      training: [national("UA Sprinkler Fitters Local 669", "ua-669-sprinkler-fitter-apprenticeship", "Five-year registered apprenticeship for sprinkler system installation, hired through a signatory contractor.")],
      payNote: "Utah's BLS projection groups sprinkler fitters with plumbers and pipefitters, so there's no separate sprinkler-fitter-only figure.",
    }),
    t("tile-setter", {
      outlook: ol([2600, 2840, 10, 210]),
      stateLicense: "contractor",
      licenseSummary: utSpecialty({ label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification" } as SourceRef, "tile work") + " Tile is grouped with flooring under this classification, named explicitly in its scope.",
      licenseAgency: { label: "Utah DOPL, S220 Carpentry and Flooring Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      training: [LEARN_ON_JOB("Tile contractors")],
    }),
    t("waterproofing-installer", {
      stateLicense: "contractor",
      licenseSummary: "Utah has no classification named specifically for waterproofing; this work generally falls under DOPL's S280 Roofing Contractor classification, which names roof-related waterproofing in its scope.",
      licenseAgency: { label: "Utah DOPL, S280 Roofing Contractor classification", url: UT_CONTRACTING.url },
      businessNote: utBusinessNote,
      payNote: "Waterproofing has no distinct federal job category, so no state-specific job count exists for it in Utah or anywhere else on this site.",
      training: [LEARN_ON_JOB("Waterproofing contractors")],
    }),
  ],
  highSchool: [
    {
      title: "Concurrent Enrollment",
      detail: "Utah public high school juniors and seniors (grades 9-12 at a public school; home-schooled students must enroll in a public high school to take part) can take approved college courses, including many CTE and trades courses, for as little as $5 a credit hour, with written parent and school approval each year. Math courses require completing Secondary Math I-III with a C average or better, and most courses look for roughly a B average or an ACT score of 22 or higher.",
      source: UT_CE,
    },
  ],
  adults: [
    {
      title: "Utah Technical Education Scholarship",
      detail: "Covers tuition, fees and books for up to 3 years for both recent high school graduates and adult learners who enroll in a designated high-demand technical program and complete a FAFSA, at Utah's 8 public technical colleges plus technical programs at a handful of other state schools.",
      source: UT_TECH_SCHOLARSHIP,
    },
    {
      title: "Apprenticeship Utah",
      detail: "The state's registered-apprenticeship hub connects adults to employer-sponsored apprenticeship programs statewide; apprentices earn wages from day one toward a nationally recognized credential.",
      source: UT_APPRENTICESHIP,
    },
  ],
  sources: [
    { label: "BLS Occupational Employment and Wage Statistics, Utah statewide, May 2025", url: "https://www.bls.gov/oes/" },
    { label: "Utah long-term occupational projections, 2024-2034 (Projections Central, via O*NET)", url: "https://www.onetonline.org/link/localtrends/47-2061.00?st=UT" },
    UT_CONTRACTING,
    UT_ELECTRICAL,
    UT_PLUMBING,
    UT_HVAC,
    UT_ELEVATOR,
    UT_FIRE,
    UT_CE,
    UT_TECH_SCHOLARSHIP,
    UT_APPRENTICESHIP,
    { label: "BEA Regional Price Parities by state, 2024", url: "https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area" },
  ],
};

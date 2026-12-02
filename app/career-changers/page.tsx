import type { Metadata } from "next";
import Link from "next/link";
import { getAllContent, urlFor } from "@/lib/content";
import { STATE_GUIDES } from "@/lib/state-guides";
import { CounselorStatePicker, MyStateGuideLink, type CounselorGuide } from "@/components/CounselorStateTools";
import { CareerSwitchMatcher, type SwitchBackground } from "@/components/CareerSwitchMatcher";

export const metadata: Metadata = {
  title: "Switching Into Construction: For Career Changers and College Grads",
  description:
    "Changing careers or just out of college? See which construction jobs your degree or current work carries over to, what switching really costs, honest answers on starting later, and who helps pay for training.",
};

// For adults switching in: career changers, new college grads, and people
// who left college. Built like /for-parents: frank, sourced, and pointing
// into the tools the site already has (College vs. Trades in its
// career-changer mode, the state guides' adult sections, the Action Plan).

const GUIDES: CounselorGuide[] = STATE_GUIDES.map((g) => ({ slug: g.slug, name: g.name, code: g.code, trades: [] }));

const BACKGROUNDS: { id: string; label: string; why: string; careers: string[] }[] = [
  {
    id: "new-grad",
    label: "Just finished (or finishing) a four-year degree",
    why: "Many general contractors hire new graduates into project engineer and field engineer jobs: tracking submittals, questions and schedules for a project team. A construction, engineering or business degree is most common, but the job is learned on site, and organized, curious people from other majors get hired too.",
    careers: ["project-engineer", "field-engineer", "estimator", "assistant-project-manager"],
  },
  {
    id: "engineering",
    label: "Engineering, architecture or design degree",
    why: "Your degree carries over directly, either on the design side or on the builder's side, where engineers who understand drawings are always in demand.",
    careers: ["project-engineer", "civil-engineer", "mep-engineer", "bim-vdc-specialist"],
  },
  {
    id: "business",
    label: "Business, finance or accounting",
    why: "Construction runs on budgets, bids and contracts. Estimating in particular rewards people who are good with numbers and comfortable with spreadsheets.",
    careers: ["estimator", "construction-accountant", "cost-engineer", "contracts-administrator"],
  },
  {
    id: "left-college",
    label: "Left college before finishing",
    why: "Your credits aren't wasted: technical colleges often accept them toward a certificate. And a paid apprenticeship needs only a high school diploma or GED, with no new debt on top of what you may already owe.",
    careers: ["electrician", "hvac-technician", "bid-coordinator", "cad-technician"],
  },
  {
    id: "military",
    label: "Military service",
    why: "Discipline, safety habits and working in crews carry straight over. Veterans can use GI Bill benefits during an apprenticeship, and Helmets to Hardhats connects veterans to building trades apprenticeships (more below).",
    careers: ["electrician", "equipment-operator", "ironworker", "safety-coordinator"],
  },
  {
    id: "mechanic",
    label: "Mechanic, maintenance or repair work",
    why: "Diagnosing and fixing equipment is the heart of several trades. You'll likely move through an apprenticeship faster than someone starting cold.",
    careers: ["hvac-technician", "elevator-technician", "millwright", "equipment-operator"],
  },
  {
    id: "retail-manager",
    label: "Retail, restaurant or hospitality management",
    why: "You already run schedules, handle people and keep things moving under pressure. That's most of the job on the coordination side of a project.",
    careers: ["safety-coordinator", "document-control-specialist", "bid-coordinator", "assistant-project-manager"],
  },
  {
    id: "warehouse",
    label: "Warehouse, delivery or logistics",
    why: "Getting materials to the right place at the right time is a constant jobsite problem, and physical work you're used to carries over to field roles.",
    careers: ["laborer", "equipment-operator", "procurement-manager", "equipment-fleet-manager"],
  },
  {
    id: "sales",
    label: "Sales or customer service",
    why: "Contractors win work through relationships, and builders who can talk to clients are rare. Sales and business development roles pay for that.",
    careers: ["construction-sales", "business-development-manager", "estimator", "marketing-proposals-manager"],
  },
  {
    id: "tech",
    label: "IT, software or data",
    why: "Construction is behind on technology and catching up fast, so people who know software and data are in demand on project teams.",
    careers: ["construction-technology-manager", "construction-data-analyst", "bim-vdc-specialist", "drone-uav-specialist"],
  },
  {
    id: "office",
    label: "Office administration",
    why: "Every project produces a mountain of documents, payroll records and contracts. Organized admin people are the ones who keep it straight.",
    careers: ["document-control-specialist", "bid-coordinator", "certified-payroll-specialist", "contracts-administrator"],
  },
  {
    id: "teaching",
    label: "Teaching or training",
    why: "Safety on a jobsite is mostly teaching: running trainings, explaining rules and changing habits. Explaining things clearly is the core skill.",
    careers: ["safety-coordinator", "safety-manager", "estimator", "specification-writer"],
  },
  {
    id: "insurance",
    label: "Insurance or real estate",
    why: "Damage, claims and property condition are their own corner of construction, and your industry knowledge is the hard part to find.",
    careers: ["insurance-adjuster", "insurance-restoration-estimator", "owners-representative", "property-condition-assessor"],
  },
];

function resolveBackgrounds(): SwitchBackground[] {
  const { careers } = getAllContent();
  return BACKGROUNDS.map((b) => ({
    id: b.id,
    label: b.label,
    why: b.why,
    careers: b.careers.flatMap((slug) => {
      const c = careers.find((x) => x.slug === slug);
      return c ? [{ href: urlFor(c), title: c.title, entry: Boolean(c.isEntryRole) }] : [];
    }),
  }));
}

const QUESTIONS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Can I afford the pay cut?",
    a: (
      <>
        Starting over in a trade usually means a lower first-year paycheck than you make now, with raises built in as you learn.
        Run your own numbers before you decide: the comparison below shows how long the dip lasts and when you come out ahead, if
        you do. Office-side roles often start closer to what a college grad already earns.
      </>
    ),
  },
  {
    q: "Am I too old to start?",
    a: (
      <>
        Registered apprenticeships take adults, not just recent high school graduates. Most ask for a high school diploma or GED
        and that you be at least 18. Experience from another job often makes you a stronger applicant,
        not a weaker one.
      </>
    ),
  },
  {
    q: "What about my body?",
    a: (
      <>
        Some trades are hard on joints and backs; others, like electrical, HVAC and inspection, are lighter. If heavy physical
        work is the worry, look at the office and coordination roles above, which use your head and the jobsite without the
        lifting.
      </>
    ),
  },
  {
    q: "What does the schedule do to my family?",
    a: (
      <>
        Field days often start around 6 or 7 a.m., jobsites move, and overtime comes in waves. In exchange, many crews are done
        by mid-afternoon. Ask any employer about start times, travel and how overtime works before you accept.
      </>
    ),
  },
];

export default function CareerChangersPage() {
  const backgrounds = resolveBackgrounds();

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wide text-amber">
        <span aria-hidden="true" className="h-px w-5 bg-amber" />
        For career changers and college grads
      </p>
      <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">Switching into construction</h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-steel">
        Whether you&rsquo;re tired of your current job, just out of college, or left school without finishing, construction has two
        doors in: start a trade and get paid to learn it, or bring your degree and experience to the side that runs the project.
        Here&rsquo;s how to tell which fits you, and what switching really costs.
      </p>

      {/* Matcher */}
      <section aria-labelledby="matcher" className="mt-10">
        <h2 id="matcher" className="font-display text-2xl font-bold text-ink">
          Start from what you do now
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-steel">
          Pick the background closest to yours to see construction careers it carries over to.
        </p>
        <div className="mt-4">
          <CareerSwitchMatcher backgrounds={backgrounds} />
        </div>
      </section>

      {/* Two doors */}
      <section aria-labelledby="doors" className="mt-12">
        <h2 id="doors" className="font-display text-2xl font-bold text-ink">
          Two doors in
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-hairline bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-clay">Door 1</p>
            <p className="mt-1 font-display text-xl font-bold text-ink">Learn a trade, get paid to train</p>
            <p className="mt-2 text-sm leading-relaxed text-steel">
              A registered apprenticeship is a real job with classes on the side: paid from the first day, with raises as your skills
              grow, and a credential recognized nationwide at the end. It takes several years, and the first year pays less than
              where you&rsquo;ll end up.
            </p>
            <Link href="/concepts/apprenticeship-program" className="mt-3 inline-block text-sm font-semibold text-navy hover:underline">
              How apprenticeships work &rarr;
            </Link>
          </div>
          <div className="rounded-lg border border-hairline bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-clay">Door 2</p>
            <p className="mt-1 font-display text-xl font-bold text-ink">Bring your degree or experience</p>
            <p className="mt-2 text-sm leading-relaxed text-steel">
              Estimating, project engineering, scheduling, safety, technology and business roles keep projects running. A degree, or
              years of related work, can get you hired without starting at the bottom of the field.
            </p>
            <Link href="/careers" className="mt-3 inline-block text-sm font-semibold text-navy hover:underline">
              Browse all careers &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* College */}
      <section aria-labelledby="college" className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-[#FBF7EE] p-5">
          <h2 id="college" className="font-display text-xl font-bold text-ink">
            Just out of college?
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
            <li>
              Look at <Link href="/careers/project-engineer" className="font-semibold text-navy hover:underline">project engineer</Link>{" "}
              and <Link href="/careers/field-engineer" className="font-semibold text-navy hover:underline">field engineer</Link> jobs
              at general contractors. They&rsquo;re the usual first step toward project manager or superintendent.
            </li>
            <li>A construction management or engineering degree helps but isn&rsquo;t always required; say what you&rsquo;ve organized and led.</li>
            <li>Larger contractors often hire graduates through campus recruiting well ahead of start dates, so apply early.</li>
            <li>Each career page shows its pay range; it climbs as you take on your own part of a project.</li>
          </ul>
        </div>
        <div className="rounded-lg bg-[#FBF7EE] p-5">
          <h2 className="font-display text-xl font-bold text-ink">Left college before finishing?</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
            <li>Your credits may count toward a technical college certificate. Ask for a transcript review before you enroll.</li>
            <li>A paid apprenticeship needs a high school diploma or GED, not a degree, and adds no new debt.</li>
            <li>Student loan payments keep coming either way; a trade that pays while you train can make them easier to cover.</li>
            <li>Office roles like bid coordinator and CAD technician hire on skills and certificates, too.</li>
          </ul>
        </div>
      </section>

      {/* Cost of switching */}
      <section aria-labelledby="cost" className="mt-12 rounded-lg border-2 border-ink bg-white p-6 sm:p-8">
        <h2 id="cost" className="font-display text-2xl font-bold text-ink">
          What switching really costs
        </h2>
        <p className="mt-2 leading-relaxed text-steel">
          College vs. Trades has a career-changer mode. It compares staying in your current job with starting an apprenticeship,
          trade school or college, year by year, using pay for your state.
        </p>
        <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
          <li>Set the starting age to your age (23 or older turns on career-changer mode).</li>
          <li>Enter what you make now.</li>
          <li>Pick a trade, and look at when each path catches up with staying put.</li>
        </ol>
        <Link
          href="/student-loan-roi"
          className="mt-4 inline-block rounded-sm bg-[#F2C200] px-4 py-2 text-sm font-bold text-ink hover:brightness-95"
        >
          Compare staying vs. switching
        </Link>
      </section>

      {/* Questions */}
      <section aria-labelledby="questions" className="mt-12">
        <h2 id="questions" className="font-display text-2xl font-bold text-ink">
          Honest answers for adults starting over
        </h2>
        <dl className="mt-5 space-y-5">
          {QUESTIONS.map((w) => (
            <div key={w.q} className="border-l-4 border-[#F2C200] pl-4">
              <dt className="font-semibold text-ink">{w.q}</dt>
              <dd className="mt-1 leading-relaxed text-steel">{w.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Paying for it */}
      <section aria-labelledby="paying" className="mt-12">
        <h2 id="paying" className="font-display text-2xl font-bold text-ink">
          Help paying for training
        </h2>
        <div className="mt-4 rounded-lg border border-hairline bg-white p-4 print:hidden">
          <CounselorStatePicker guides={GUIDES} />
        </div>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-semibold text-ink">Your state&rsquo;s adult programs</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              Free or low-cost technical college programs, state training grants and apprenticeship offices, gathered for your
              state.
            </p>
            <MyStateGuideLink
              guides={GUIDES}
              anchor="adults"
              className="mt-2 inline-block text-sm font-semibold text-navy hover:underline"
              label="Options for adults in {state}"
              fallback="Choose your state's guide"
              arrow
            />
          </li>
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-semibold text-ink">Your local American Job Center</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              Federally funded job centers can help pay for training for adults and laid-off workers who qualify, including some
              apprenticeships. Rules vary by area, so ask your local center.
            </p>
            <a
              href="https://www.dol.gov/agencies/eta/workforce-investment/adult"
              className="mt-2 inline-block text-sm font-semibold text-navy hover:underline"
            >
              About adult and dislocated worker programs &rarr;
            </a>
          </li>
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-semibold text-ink">Veterans: the GI Bill</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              GI Bill benefits can help cover living expenses while you train in an approved apprenticeship, on top of your wages.
            </p>
            <a
              href="https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/on-the-job-training-apprenticeships/"
              className="mt-2 inline-block text-sm font-semibold text-navy hover:underline"
            >
              GI Bill for apprenticeships (VA) &rarr;
            </a>
          </li>
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-semibold text-ink">Veterans: Helmets to Hardhats</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              A national nonprofit that connects veterans, National Guard and Reserve members with apprenticeships in the
              building trades.
            </p>
            <a href="https://helmetstohardhats.org" className="mt-2 inline-block text-sm font-semibold text-navy hover:underline">
              Helmets to Hardhats &rarr;
            </a>
          </li>
        </ul>
      </section>

      {/* Next steps */}
      <section aria-labelledby="next" className="mt-12 rounded-lg bg-ink p-6 text-paper sm:p-8">
        <h2 id="next" className="font-display text-2xl font-bold">
          Your next three steps
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-paper/90">
          <li>
            Take the{" "}
            <Link href="/quizzes/find-your-career" className="font-semibold text-[#F2C200] hover:underline">
              career quiz
            </Link>{" "}
            to narrow it to two or three careers.
          </li>
          <li>
            Run the{" "}
            <Link href="/student-loan-roi" className="font-semibold text-[#F2C200] hover:underline">
              staying vs. switching numbers
            </Link>{" "}
            for your top pick.
          </li>
          <li>
            Build an{" "}
            <Link href="/action-plan" className="font-semibold text-[#F2C200] hover:underline">
              Action Plan
            </Link>{" "}
            that fits around your current job: set the hours you actually have each week.
          </li>
        </ol>
        <Link
          href="/programs"
          className="mt-5 inline-block rounded-sm border-2 border-paper/70 px-4 py-2 text-sm font-bold text-paper hover:bg-paper/10"
        >
          Find a training program
        </Link>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-steel">
        Sources: apprenticeship facts from{" "}
        <a href="https://www.apprenticeship.gov/become-apprentice" className="underline">Apprenticeship.gov</a>; training help from
        the{" "}
        <a href="https://www.dol.gov/agencies/eta/workforce-investment/adult" className="underline">U.S. Department of Labor</a>; GI
        Bill from{" "}
        <a href="https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/on-the-job-training-apprenticeships/" className="underline">
          the VA
        </a>
        ; pay comparisons from BLS data on College vs. Trades.
      </p>
    </div>
  );
}

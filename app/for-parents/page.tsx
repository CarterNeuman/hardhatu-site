import type { Metadata } from "next";
import Link from "next/link";
import { STATE_GUIDES } from "@/lib/state-guides";
import { STATES } from "@/lib/state-pay-data";
import { COLLEGE_COSTS } from "@/lib/roi-model";
import { lookup, occupation, NATIONAL } from "@/lib/state-pay-lookup";
import { CounselorStatePicker, MyStateGuideLink, type CounselorGuide } from "@/components/CounselorStateTools";
import { ParentPayNumbers, type StatePay } from "@/components/ParentPayNumbers";

export const metadata: Metadata = {
  title: "For Parents: Is Construction a Real Option for My Teen?",
  description:
    "A straight answer for parents of high schoolers: what construction careers pay in your state, how teens get in, the real downsides, and the red flags to watch for before signing up for any program.",
};

// Written for parents of high schoolers: the honest briefing a parent
// would get from a friend who works in construction. Every number comes
// from data the rest of the site already sources; the state-specific parts
// follow the state the visitor picked anywhere on the site (lib/my-state.ts).

const GUIDES: CounselorGuide[] = STATE_GUIDES.map((g) => ({ slug: g.slug, name: g.name, code: g.code, trades: [] }));

const TRADES = [
  { soc: "47-2111", label: "Electrician" },
  { soc: "47-2152", label: "Plumber" },
  { soc: "49-9021", label: "HVAC technician" },
];
const LADDER = [
  { soc: "47-1011", label: "Foreman (runs a crew)" },
  { soc: "11-9021", label: "Construction manager" },
];

function payFor(code: string, name: string): StatePay {
  let national = false;
  const row = (t: { soc: string; label: string }) => {
    const l = lookup(occupation(t.soc), code);
    if (l.national) national = true;
    return { label: t.label, start: l.curve.p10, typical: l.curve.median };
  };
  const meta = STATES.find((s) => s.code === code);
  const tuition = meta?.tuition ?? null;
  return {
    code,
    name,
    trades: TRADES.map(row),
    ladder: LADDER.map(row),
    national,
    tuition4: (tuition ?? COLLEGE_COSTS.tuition["public-in"]) * 4,
    tuitionNational: tuition === null,
  };
}

const PAY_BY_STATE: StatePay[] = STATE_GUIDES.map((g) => payFor(g.code, g.name));
const PAY_US: StatePay = payFor(NATIONAL, "the U.S.");

const WORRIES: { q: string; a: React.ReactNode }[] = [
  {
    q: "Won't the pay top out?",
    a: (
      <>
        Not if they keep going. The usual ladder is apprentice, then journeyworker (fully trained and licensed), then foreman, then{" "}
        <Link href="/careers/superintendent" className="font-semibold text-navy hover:underline">superintendent</Link> or project
        manager, and some start their own business. The &ldquo;moving up&rdquo; numbers above show where that leads.
      </>
    ),
  },
  {
    q: "Is it safe?",
    a: (
      <>
        It carries real risk: construction had 1,034 deaths in 2024, and falls are the leading cause. Good employers train for it
        (the{" "}
        <Link href="/concepts/osha-10-30-training" className="font-semibold text-navy hover:underline">OSHA 10</Link> course is
        common), and federal rules keep workers under 18 off roofs and out of trenches unless they&rsquo;re in a registered
        apprenticeship or school work program. Ask any employer how they train new people.
      </>
    ),
  },
  {
    q: "What does it do to their body by 50?",
    a: (
      <>
        Field work is physical, and years of it add up. That&rsquo;s why many people move off the tools in their 30s and 40s into
        supervising, inspecting or{" "}
        <Link href="/careers/estimator" className="font-semibold text-navy hover:underline">estimating</Link>, where the
        experience from the field is exactly what gets them hired.
      </>
    ),
  },
  {
    q: "Will AI take these jobs?",
    a: (
      <>
        Nobody can promise any job is safe from change. But this work happens with hands, in a different building every few months,
        and that is some of the hardest work to automate. Expect the tools to change; the need for people who can install, fix and
        run a crew isn&rsquo;t going away soon.
      </>
    ),
  },
  {
    q: "Does this close the door on college?",
    a: (
      <>
        No. Many registered apprenticeships earn college credit along the way, high schoolers can often take dual-enrollment
        classes, and plenty of people go back for a degree later, sometimes with an employer helping pay for it. Picking a trade at
        18 is a start, not a final answer.
      </>
    ),
  },
];

export default function ForParentsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <p className="mb-2 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wide text-amber">
        <span aria-hidden="true" className="h-px w-5 bg-amber" />
        For parents of high schoolers
      </p>
      <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">Is construction a real option for my teenager?</h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-steel">
        You&rsquo;ve probably been told college is the safe path. For a lot of students it is. Here is what the other path actually
        looks like, good and bad, so you can help your teen decide with real numbers instead of rumors.
      </p>

      {/* Numbers */}
      <section aria-labelledby="numbers" className="mt-10">
        <h2 id="numbers" className="font-display text-2xl font-bold text-ink">
          The numbers where you live
        </h2>
        <div className="mt-4 rounded-lg border border-hairline bg-white p-4">
          <CounselorStatePicker guides={GUIDES} />
        </div>
        <ParentPayNumbers byState={PAY_BY_STATE} us={PAY_US} />
      </section>

      {/* Ways in */}
      <section aria-labelledby="ways-in" className="mt-12">
        <h2 id="ways-in" className="font-display text-2xl font-bold text-ink">
          How teens actually get in
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-steel">
          There&rsquo;s no single route. Most people use one or two of these.
        </p>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-display text-xl font-bold text-ink">1. Start in high school</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              Construction classes (often called CTE), dual-enrollment courses at a technical college, and pre-apprenticeship
              programs let a student try the work and earn credentials before graduating, usually free.
            </p>
            <MyStateGuideLink
              guides={GUIDES}
              anchor="high-school"
              className="mt-3 inline-block text-sm font-semibold text-navy hover:underline"
              label="High school programs in {state}"
              fallback="High school programs by state"
              arrow
            />
          </li>
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-display text-xl font-bold text-ink">2. A registered apprenticeship</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              A real job with classes on the side: paid from day one, with raises built in as skills grow, and a credential at the
              end that&rsquo;s recognized nationwide. It takes several years, depending on the trade.
            </p>
            <Link href="/concepts/apprenticeship-program" className="mt-3 inline-block text-sm font-semibold text-navy hover:underline">
              How apprenticeships work &rarr;
            </Link>
          </li>
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-display text-xl font-bold text-ink">3. A technical or community college</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              A certificate or two-year program, often much cheaper than a four-year school and sometimes free through state grants.
            </p>
            <MyStateGuideLink
              guides={GUIDES}
              anchor="adults"
              className="mt-3 inline-block text-sm font-semibold text-navy hover:underline"
              label="Technical college and free-tuition options in {state}"
              fallback="Training options by state"
              arrow
            />
          </li>
          <li className="rounded-lg border border-hairline bg-white p-5">
            <p className="font-display text-xl font-bold text-ink">4. Get hired after graduation</p>
            <p className="mt-1 text-sm leading-relaxed text-steel">
              Many contractors hire helpers and laborers at 18 and train them on the job. It&rsquo;s the fastest start, and a common
              way into an apprenticeship.
            </p>
            <Link href="/programs" className="mt-3 inline-block text-sm font-semibold text-navy hover:underline">
              Find a training program &rarr;
            </Link>
          </li>
        </ol>
      </section>

      {/* Worries */}
      <section aria-labelledby="worries" className="mt-12">
        <h2 id="worries" className="font-display text-2xl font-bold text-ink">
          The questions parents ask most
        </h2>
        <dl className="mt-5 space-y-5">
          {WORRIES.map((w) => (
            <div key={w.q} className="border-l-4 border-[#F2C200] pl-4">
              <dt className="font-semibold text-ink">{w.q}</dt>
              <dd className="mt-1 leading-relaxed text-steel">{w.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Red flags */}
      <section aria-labelledby="red-flags" className="mt-12 rounded-lg border-2 border-ink bg-white p-6 sm:p-8">
        <h2 id="red-flags" className="font-display text-2xl font-bold text-ink">
          Before you sign anything
        </h2>
        <p className="mt-2 leading-relaxed text-steel">
          Most programs are honest. A few are expensive and oversell. These are the warning signs the Federal Trade Commission tells
          families to watch for.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink">
          <li>
            <strong>A promised job.</strong> No school can guarantee one. Treat &ldquo;guaranteed placement&rdquo; as a reason to
            walk away.
          </li>
          <li>
            <strong>Pressure to enroll today.</strong> Recruiters may be paid per student. Take the paperwork home and ask how to
            cancel.
          </li>
          <li>
            <strong>No numbers in writing.</strong> Ask for the completion rate, how many graduates got jobs in the field, and their
            average starting pay, and compare that with what the program costs.
          </li>
          <li>
            <strong>Hidden costs.</strong> Ask whether tools, books, uniforms and licensing exam fees are included.
          </li>
          <li>
            <strong>No accreditation or state license.</strong> Check both before paying. For an apprenticeship, look it up on the
            U.S. Department of Labor&rsquo;s{" "}
            <a href="https://www.apprenticeship.gov/apprenticeship-finder" className="font-semibold text-navy hover:underline">
              Apprenticeship Finder
            </a>{" "}
            to make sure it&rsquo;s registered. A registered apprenticeship is a paid job, so be wary of anything calling itself an apprenticeship that asks for big tuition up front.
          </li>
        </ul>
      </section>

      {/* Costs */}
      <section aria-labelledby="costs" className="mt-12">
        <h2 id="costs" className="font-display text-2xl font-bold text-ink">
          Costs nobody mentions
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-steel">
          Cheaper than college doesn&rsquo;t mean free. Plan for these in the first year:
        </p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            ["Basic hand tools", "Many trades expect new workers to bring their own, then build up a kit over time."],
            ["Boots and work gear", "Safety-toe boots and weather gear wear out fast."],
            ["A reliable ride", "Jobsites move every few months, often where buses don't go, and the day starts early."],
            ["Dues and fees", "Union apprentices pay dues, and some licenses have exam and renewal fees."],
          ].map(([t, d]) => (
            <li key={t} className="rounded-lg border border-hairline bg-white p-4">
              <p className="font-semibold text-ink">{t}</p>
              <p className="mt-1 text-sm leading-relaxed text-steel">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Together */}
      <section aria-labelledby="together" className="mt-12">
        <h2 id="together" className="font-display text-2xl font-bold text-ink">
          Do this together, in about 30 minutes
        </h2>
        <ol className="mt-4 space-y-3">
          {[
            { t: "Take the career quiz side by side.", d: "A few minutes, and it ends with their top matches.", href: "/quizzes/find-your-career", l: "Career quiz" },
            { t: "Read the hard parts of their top match.", d: "Every career page lists the downsides next to the pay. Talk about which ones they could live with.", href: "/careers", l: "All careers" },
            { t: "Build a plan for the next few weeks.", d: "The Action Plan turns a career into small steps: who to call, what to take, what to try first.", href: "/action-plan", l: "Action Plan" },
          ].map((s, i) => (
            <li key={s.t} className="flex gap-4 rounded-lg border border-hairline bg-white p-4">
              <span className="font-display text-2xl font-bold text-amber">{i + 1}</span>
              <div>
                <p className="font-semibold text-ink">{s.t}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-steel">{s.d}</p>
                <Link href={s.href} className="mt-1 inline-block text-sm font-semibold text-navy hover:underline">
                  {s.l} &rarr;
                </Link>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-lg bg-[#FBF7EE] p-5">
          <p className="font-semibold text-ink">Questions to start the conversation (not to quiz them)</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink">
            <li>What&rsquo;s something you&rsquo;ve built or fixed that you were proud of?</li>
            <li>Would you rather be outside and moving, or inside solving problems?</li>
            <li>How do you feel about four more years of school right now?</li>
            <li>If you could get paid to learn a skill, which one would you pick?</li>
          </ul>
        </div>
      </section>

      {/* Share */}
      <section aria-labelledby="share" className="mt-12 rounded-lg bg-ink p-6 text-paper sm:p-8">
        <h2 id="share" className="font-display text-2xl font-bold">
          Take it with you
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-paper/85">
          Print the one-page version for the fridge, or send your teen&rsquo;s school counselor our free tools for students.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/counselors/parent-handout" className="rounded-sm bg-[#F2C200] px-4 py-2 text-sm font-bold text-ink hover:brightness-95">
            Printable parent handout
          </Link>
          <Link href="/counselors" className="rounded-sm border-2 border-paper/70 px-4 py-2 text-sm font-bold text-paper hover:bg-paper/10">
            For counselors and teachers
          </Link>
        </div>
      </section>

      <p className="mt-8 text-xs leading-relaxed text-steel">
        Sources: pay from the U.S. Bureau of Labor Statistics (May 2025); tuition from the College Board (2025-26); construction
        deaths from{" "}
        <a href="https://www.osha.gov/stopfalls/fatfacts" className="underline">OSHA</a> (2024 data); rules for workers under 18 from
        the{" "}
        <a href="https://www.dol.gov/agencies/whd/child-labor/faq" className="underline">U.S. Department of Labor</a>; apprenticeship
        facts from{" "}
        <a href="https://www.apprenticeship.gov/become-apprentice" className="underline">Apprenticeship.gov</a>; program warning signs
        from the{" "}
        <a href="https://consumer.ftc.gov/articles/choosing-vocational-school-or-certificate-program" className="underline">
          Federal Trade Commission
        </a>
        .
      </p>
    </div>
  );
}

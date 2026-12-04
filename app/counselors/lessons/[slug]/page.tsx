import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { STATE_GUIDES } from "@/lib/state-guides";
import { ASCA, COUNSELOR_LESSONS, CRP, getCounselorLesson, type LessonStep } from "@/lib/counselor-lessons";
import { CounselorStatePicker, MyStateGuideLink, type CounselorGuide } from "@/components/CounselorStateTools";

// A ready-to-teach lesson plan (lib/counselor-lessons.ts). Prints as the
// teacher's plan, then the student worksheet on its own page.

const GUIDES: CounselorGuide[] = STATE_GUIDES.map((g) => ({ slug: g.slug, name: g.name, code: g.code, trades: [] }));

export function generateStaticParams() {
  return COUNSELOR_LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getCounselorLesson(slug);
  if (!l) return {};
  return {
    title: `${l.title} (${l.grades} lesson plan)`,
    description: `${l.oneLine} A free ${l.minutes}-minute lesson plan for counselors and teachers, with standards, steps and a printable worksheet.`,
  };
}

function StepLink({ link }: { link: NonNullable<LessonStep["link"]> }) {
  const cls = "mt-2 inline-block text-sm font-semibold text-navy hover:underline print:hidden";
  if (link.href === "state-guide") {
    return <MyStateGuideLink guides={GUIDES} className={cls} label={`{state} ${link.label}`} fallback={`Your state's ${link.label}`} arrow />;
  }
  return (
    <Link href={link.href} className={cls}>
      {link.label} &rarr;
    </Link>
  );
}

function Lines({ n }: { n: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="h-8 border-b border-ink/30" />
      ))}
    </div>
  );
}

export default async function LessonPlanPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getCounselorLesson(slug);
  if (!l) notFound();
  const others = COUNSELOR_LESSONS.filter((x) => x.slug !== l.slug);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/counselors/lessons" className="text-sm font-semibold text-navy hover:underline">
          &larr; All lesson plans
        </Link>
        <PrintButton label="Print plan and worksheet" />
      </div>

      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">
        Lesson plan &middot; {l.grades} &middot; {l.minutes} minutes
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold text-ink sm:text-5xl">{l.title}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-steel">{l.oneLine}</p>

      <dl className="mt-6 grid gap-4 rounded-lg border-2 border-ink bg-white p-5 sm:grid-cols-[auto_auto_1fr]">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-clay">Grades</dt>
          <dd className="mt-1 font-semibold text-ink">{l.grades}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-clay">Time</dt>
          <dd className="mt-1 font-semibold text-ink">{l.minutes} minutes</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-clay">Students leave with</dt>
          <dd className="mt-1 text-ink">{l.leaveWith}</dd>
        </div>
      </dl>

      <div className="mt-4 rounded-lg border border-hairline bg-white p-4 print:hidden">
        <CounselorStatePicker guides={GUIDES} />
      </div>

      {/* Goals + standards */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="goals">
          <h2 id="goals" className="font-display text-2xl font-bold text-ink">
            Students will be able to say
          </h2>
          <ul className="mt-3 space-y-2">
            {l.canStatements.map((c) => (
              <li key={c} className="flex gap-2 leading-relaxed text-ink">
                <span aria-hidden="true" className="font-bold text-amber">&#10003;</span>
                {c}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="standards" className="rounded-lg bg-[#FBF7EE] p-5">
          <h2 id="standards" className="font-display text-2xl font-bold text-ink">
            Standards
          </h2>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-clay">ASCA Student Standards</p>
          <ul className="mt-1.5 space-y-1.5 text-sm">
            {l.asca.map((c) => (
              <li key={c}>
                <span className="font-mono font-semibold text-ink">{ASCA[c].code}</span>{" "}
                <span className="text-steel">{ASCA[c].text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-clay">CTE Career Ready Practices</p>
          <ul className="mt-1.5 space-y-1.5 text-sm">
            {l.crp.map((c) => (
              <li key={c}>
                <span className="font-mono font-semibold text-ink">{CRP[c].code}</span>{" "}
                <span className="text-steel">{CRP[c].text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Materials + prep */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="materials">
          <h2 id="materials" className="font-display text-xl font-bold text-ink">
            Materials
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
            {l.materials.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="prep">
          <h2 id="prep" className="font-display text-xl font-bold text-ink">
            Before class (about 10 minutes)
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
            {l.prep.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Steps */}
      <section aria-labelledby="steps" className="mt-10">
        <h2 id="steps" className="font-display text-2xl font-bold text-ink">
          The lesson, step by step
        </h2>
        <ol className="mt-4 space-y-3">
          {l.steps.map((s) => (
            <li key={s.time} className="grid gap-2 rounded-lg border border-hairline bg-white p-5 sm:grid-cols-[100px_1fr]">
              <span className="font-mono text-sm font-semibold text-clay">{s.time}</span>
              <div>
                <p className="font-semibold text-ink">{s.title}</p>
                <div className="mt-2 grid gap-3 text-sm leading-relaxed sm:grid-cols-2">
                  <p>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-steel">You</span>
                    <span className="text-ink">{s.teacher}</span>
                  </p>
                  <p>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-steel">Students</span>
                    <span className="text-ink">{s.students}</span>
                  </p>
                </div>
                {s.link && <StepLink link={s.link} />}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Exit ticket */}
      <section aria-labelledby="exit" className="mt-10 grid gap-6 md:grid-cols-2">
        <div>
          <h2 id="exit" className="font-display text-xl font-bold text-ink">
            Exit ticket
          </h2>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
            {l.exitTicket.prompts.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
        <div className="rounded-lg bg-[#FBF7EE] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-clay">What a strong answer looks like</p>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
            {l.exitTicket.example.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tips + follow-up */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="tips">
          <h2 id="tips" className="font-display text-xl font-bold text-ink">
            Tips and adjustments
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
            {l.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="follow-up">
          <h2 id="follow-up" className="font-display text-xl font-bold text-ink">
            After the lesson
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
            {l.followUp.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Worksheet: its own printed page */}
      <section aria-labelledby="worksheet" className="mt-12 rounded-lg border-2 border-dashed border-ink/40 bg-white p-6 sm:p-8 print:mt-0 print:break-before-page print:border-0 print:p-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-clay print:hidden">Student worksheet (prints on its own page)</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 id="worksheet" className="font-display text-3xl font-bold text-ink">
            {l.worksheet.title}
          </h2>
          <p className="text-sm text-ink">Name ______________________ &nbsp; Date __________</p>
        </div>
        <p className="mt-1 text-sm text-steel">{l.worksheet.intro}</p>
        <ol className="mt-5 space-y-4">
          {l.worksheet.items.map((it, i) => (
            <li key={it.q} className="text-sm text-ink">
              <p>
                <span className="font-semibold">{i + 1}.</span> {it.q}
                {it.hint && <span className="text-steel"> ({it.hint})</span>}
              </p>
              <Lines n={it.lines ?? 1} />
            </li>
          ))}
        </ol>
        <div className="mt-8 border-t-2 border-dashed border-ink/40 pt-4">
          <p className="font-display text-xl font-bold text-ink">Exit ticket</p>
          <ol className="mt-3 space-y-3">
            {l.exitTicket.prompts.map((p, i) => (
              <li key={p} className="text-sm text-ink">
                <p>
                  <span className="font-semibold">{i + 1}.</span> {p}
                </p>
                <Lines n={1} />
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 text-xs text-steel">breakgroundu.com/counselors &middot; free, no ads</p>
      </section>

      {/* More lessons */}
      <section aria-labelledby="more" className="mt-12 print:hidden">
        <h2 id="more" className="font-display text-xl font-bold text-ink">
          More lesson plans
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/counselors/lessons/${o.slug}`} className="group block h-full rounded-lg border border-hairline bg-white p-4 hover:border-navy">
                <p className="text-xs font-semibold uppercase tracking-wide text-clay">
                  {o.grades} &middot; {o.minutes} min
                </p>
                <p className="mt-1 font-semibold text-ink group-hover:text-navy group-hover:underline">{o.title}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 text-xs leading-relaxed text-steel">
        Standards: American School Counselor Association (2021), ASCA Student Standards: Mindsets and Behaviors for Student Success;
        Advance CTE, Career Ready Practices of the Common Career Technical Core. Your state may word its own standards differently.
      </p>
    </div>
  );
}

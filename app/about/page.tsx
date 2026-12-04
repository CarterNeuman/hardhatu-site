import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "Why BreakGroundU exists and who it's built for.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-ink">About BreakGroundU</h1>
      <p className="mt-4 text-lg leading-relaxed text-steel">
        BreakGroundU exists to help people new to construction see the whole industry clearly,
        the careers, the terminology, the process, and the path to actually getting hired,
        before they have to learn it the hard way on a jobsite or in an interview.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink">
        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Why This Exists</h2>
          <p className="mt-3">
            Construction offers real, well-paying careers that don't require a four-year
            degree, but the industry is hard to see from the outside. A high schooler
            weighing options, or an adult considering a career change, rarely gets a clear
            picture of what the jobs actually involve, what they pay, what credentials
            matter, or how a project even comes together. BreakGroundU is an attempt to close
            that gap with a single, free, honest reference.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-ink">How to Use It</h2>
          <p className="mt-3">
            The site is built Wikipedia-style: every career, concept, lesson, and exam guide
            links to the others, so you can start anywhere and follow what's actually
            connected. Read a career page and click into the terms it mentions. Read a
            concept and see which careers deal with it every day. Work through a lesson and
            watch a real jobsite scenario tie several of those pieces together.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Always Free</h2>
          <p className="mt-3">
            BreakGroundU is an independent, still-growing project, and everything on it is free
            to use: careers, concepts, lessons, interview and certification prep, state guides,
            all of it. There's no paywall, and no plan to add one. Careers and Concepts are open
            to read without creating an account. Everything else, Lessons, Interview and Exam
            Prep, the Action Plan, and more, just asks you to sign in with a free account, so
            your quiz results and progress are saved and waiting for you next time.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Who Built This</h2>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex shrink-0 flex-col items-center text-center sm:w-32">
              <Image
                src="/images/carter-neuman.jpg"
                alt="Carter Neuman, founder of BreakGroundU"
                width={112}
                height={112}
                className="h-28 w-28 rounded-full object-cover ring-4 ring-paper shadow-md"
              />
              <p className="mt-3 font-display text-lg font-bold text-ink">Carter Neuman</p>
              <p className="text-sm text-steel">Founder, BreakGroundU</p>
            </div>
            <div>
              <p>
                I didn&apos;t grow up planning to work in construction. I fell into it more by
                luck than by any clear plan, and it&apos;s turned out to be one of the better
                accidents of my life. I&apos;ve been working in construction for over two years
                now, and the thing that&apos;s stuck with me the most is that there&apos;s
                always more to learn. Construction isn&apos;t something you ever fully master,
                there&apos;s always another system, another code, another way a job can go
                sideways, and I think that&apos;s actually part of what makes it worth doing.
              </p>
              <p className="mt-3">
                I&apos;ve always loved teaching and learning, and the more time I spent in this
                industry, the more I noticed how little good, honest information exists for
                someone just starting out. Most of what&apos;s out there either oversells
                construction or undersells it. I wanted to build something different: a place
                that actually helps people figure out if a trade is right for them, what it
                pays, what it takes to get licensed, and what the job is really like, without
                spin in either direction.
              </p>
              <p className="mt-3">
                I&apos;m confident these jobs aren&apos;t going anywhere. Buildings always need
                to go up, and someone always has to know how. My goal with BreakGroundU
                isn&apos;t to make construction look good. It&apos;s to give people the real
                picture so they can make a good decision for themselves.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-ink">Spot Something Wrong?</h2>
          <p className="mt-3">
            Licensing rules, certifications, and industry practices change, and this site
            covers a lot of ground. If something looks outdated or incorrect, reach out on
            the <a href="/contact" className="text-amber underline decoration-amber/40 underline-offset-2 hover:text-clay hover:decoration-clay">Contact page</a>, corrections make the whole site better for the next
            person who reads it.
          </p>
        </section>
      </div>
    </div>
  );
}

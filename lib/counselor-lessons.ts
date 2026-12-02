// Ready-to-teach lesson plans for /counselors/lessons/<slug>. One plan per
// grade band: grades 9-10 explore, grades 11-12 compare and act. Each lists
// only the standards it actually practices.
//
// Standards (checked Dec 2026):
//  - ASCA Student Standards: Mindsets & Behaviors for Student Success
//    (American School Counselor Association, 2021). Codes and wording are
//    ASCA's own.
//  - Career Ready Practices, Common Career Technical Core (Advance CTE).
//    Still the version most state CTE frameworks cite; Advance CTE
//    modernized its Career Clusters Framework in Oct 2024, so states may
//    word these differently.
//
// Step links: href "state-guide" means the chosen state's field guide
// (filled in the browser from the counselor's saved state pick).

export type Standard = { code: string; text: string };

export const ASCA: Record<string, Standard> = {
  "M 6": { code: "M 6", text: "Understanding that postsecondary education and life-long learning are necessary for long-term success" },
  "B-LS 1": { code: "B-LS 1", text: "Critical-thinking skills to make informed decisions" },
  "B-LS 5": { code: "B-LS 5", text: "Media and technology skills to enhance learning" },
  "B-LS 7": { code: "B-LS 7", text: "Long- and short-term academic, career and social/emotional goals" },
  "B-LS 9": { code: "B-LS 9", text: "Decision-making informed by gathering evidence, getting others' perspectives and recognizing personal bias" },
  "B-SMS 4": { code: "B-SMS 4", text: "Delayed gratification for long-term rewards" },
  "B-SMS 5": { code: "B-SMS 5", text: "Perseverance to achieve long- and short-term goals" },
  "B-SS 3": { code: "B-SS 3", text: "Positive relationships with adults to support success" },
  "B-SS 8": { code: "B-SS 8", text: "Advocacy skills for self and others and ability to assert self, when necessary" },
};

export const CRP: Record<string, Standard> = {
  "CRP 3": { code: "CRP 3", text: "Attend to personal health and financial well-being" },
  "CRP 4": { code: "CRP 4", text: "Communicate clearly and effectively and with reason" },
  "CRP 7": { code: "CRP 7", text: "Employ valid and reliable research strategies" },
  "CRP 8": { code: "CRP 8", text: "Utilize critical thinking to make sense of problems and persevere in solving them" },
  "CRP 10": { code: "CRP 10", text: "Plan education and career paths aligned to personal goals" },
};

export type LessonStep = {
  time: string;
  title: string;
  teacher: string; // what the teacher does or says
  students: string; // what students do
  link?: { href: string; label: string };
};

export type WorksheetItem = { q: string; lines?: number; hint?: string };

export type CounselorLesson = {
  slug: string;
  title: string;
  grades: string;
  band: "explore" | "decide";
  minutes: number;
  oneLine: string;
  leaveWith: string;
  canStatements: string[];
  asca: string[];
  crp: string[];
  materials: string[];
  prep: string[];
  steps: LessonStep[];
  tips: string[];
  exitTicket: { prompts: string[]; example: string[] };
  worksheet: { title: string; intro: string; items: WorksheetItem[] };
  followUp: string[];
};

export const COUNSELOR_LESSONS: CounselorLesson[] = [
  {
    slug: "find-your-fit",
    title: "Find your fit in construction",
    grades: "Grades 9-10",
    band: "explore",
    minutes: 45,
    oneLine: "Students match their interests to construction careers and look up what one of them really pays and takes.",
    leaveWith: "Three careers that fit them, real starting pay in your state, and one honest downside of the work.",
    canStatements: [
      "I can name three construction careers that fit what I like to do.",
      "I can find the starting pay and one way into one of them in my state.",
      "I can explain one thing about that job that surprised me, good or bad.",
    ],
    asca: ["M 6", "B-LS 5", "B-LS 9"],
    crp: ["CRP 7", "CRP 10"],
    materials: [
      "One phone, tablet or laptop per student (pairs work too)",
      "A projector or board for the opening",
      "One printed worksheet per student (end of this page)",
    ],
    prep: [
      "Take the career quiz yourself once (about 5 minutes) so you know what students will see.",
      "Pick your state on the counselor page, so every guide link here points to your state.",
      "Students need a free account to see their quiz results (Google or email sign-in, ages 13 and up). Let them know ahead of time, or have them use the careers list instead.",
    ],
    steps: [
      {
        time: "0-5 min",
        title: "Guess the pay",
        teacher: "Put the state field guide's pay table on the board with the numbers covered. Ask: what do you think an electrician, a plumber and a heavy equipment operator make in their first year here? Then reveal.",
        students: "Write a guess for each, then compare with the real numbers.",
        link: { href: "state-guide", label: "field guide" },
      },
      {
        time: "5-15 min",
        title: "Everyone takes the career quiz",
        teacher: "Have students open the quiz. Remind them there are no wrong answers and it covers office and design jobs too, not only the field.",
        students: "Take the quiz and write their top three matches on the worksheet.",
        link: { href: "/quizzes/find-your-career", label: "Career quiz" },
      },
      {
        time: "15-30 min",
        title: "Dig into the top match",
        teacher: "Walk the room. Push students past the job title: what does a normal day look like, and how do people get in?",
        students: "Open their top match's career page and the same trade in the state field guide. Fill in what the job is, one part of a typical day, starting pay in our state, one way in, and one hard part of the work.",
        link: { href: "/careers", label: "All careers" },
      },
      {
        time: "30-40 min",
        title: "Pair share",
        teacher: "Pair students up. Ask two or three to share a surprise with the room.",
        students: "Tell a partner one thing that surprised them. The partner asks one follow-up question.",
      },
      {
        time: "40-45 min",
        title: "Exit ticket",
        teacher: "Collect the exit tickets. They make a quick list of who is curious about what.",
        students: "Answer the three exit ticket questions.",
      },
    ],
    tips: [
      "A student who says \"this isn't for me\": point them to the design, estimating or project management careers. Construction includes desk jobs too.",
      "No device or no account: pair them with a classmate, or use the careers list by category instead of the quiz.",
      "English learners: pairs work well, and the career pages read at a plain-language level.",
      "Short on time: skip the pair share and give the exit ticket as homework.",
    ],
    exitTicket: {
      prompts: [
        "My top career match is:",
        "Its starting pay in our state is about:",
        "One thing I didn't know before today:",
      ],
      example: [
        "HVAC technician",
        "About $40,000 a year to start, more with experience",
        "You can get paid while you train through an apprenticeship instead of paying for school.",
      ],
    },
    worksheet: {
      title: "Find your fit",
      intro: "Use the career quiz, your top match's career page, and our state's field guide.",
      items: [
        { q: "My guesses for first-year pay (electrician, plumber, equipment operator):", lines: 1 },
        { q: "My top three career matches:", lines: 3 },
        { q: "My top match, in one sentence: what does this person do?", lines: 2 },
        { q: "One thing from a typical day in this job:", lines: 1 },
        { q: "Starting pay in our state:", lines: 1, hint: "From the field guide's pay table" },
        { q: "One way in (school, apprenticeship or straight to work):", lines: 1 },
        { q: "One hard part of this work:", lines: 1, hint: "Listed beside the pay in the field guide" },
        { q: "Would I want to try this? Why or why not?", lines: 2 },
      ],
    },
    followUp: [
      "Send the parent handout home with the exit ticket.",
      "Students who were curious are ready for the 11th-12th grade lessons later, or a one-on-one with the pathway map.",
    ],
  },
  {
    slug: "the-money-talk",
    title: "The money talk: college, trades and debt",
    grades: "Grades 11-12",
    band: "decide",
    minutes: 50,
    oneLine: "Students compare what college and an apprenticeship cost and pay over ten years, using real numbers for your state.",
    leaveWith: "A side-by-side of two paths they're actually considering, and a clear idea of what each one costs before it pays.",
    canStatements: [
      "I can compare the cost and pay of two paths after high school using real data.",
      "I can explain how student loans and paid training change the picture.",
      "I can name something the numbers don't show that matters to my choice.",
    ],
    asca: ["M 6", "B-LS 1", "B-SMS 4"],
    crp: ["CRP 3", "CRP 8"],
    materials: [
      "One device per pair of students",
      "A projector to show the comparison chart",
      "One printed worksheet per student",
    ],
    prep: [
      "Open College vs. Trades once and try changing the trade and the college job, so you can demo it in a minute.",
      "Pick your state on the counselor page; College vs. Trades has its own state picker too.",
      "No sign-in needed for this lesson.",
    ],
    steps: [
      {
        time: "0-5 min",
        title: "Take a vote",
        teacher: "Ask: by age 25, who is further ahead with money, a four-year college grad or someone who started an electrical apprenticeship at 18? Take a show of hands.",
        students: "Vote and write their guess on the worksheet.",
      },
      {
        time: "5-10 min",
        title: "Demo the tool",
        teacher: "Project College vs. Trades. Show how to pick a trade and a college job, choose the age to compare at, and read the chart: below zero means you still owe more than you've earned.",
        students: "Watch, then open the page on their own device.",
        link: { href: "/student-loan-roi", label: "College vs. Trades" },
      },
      {
        time: "10-25 min",
        title: "Compare two real paths",
        teacher: "Have pairs pick a trade and a college job that one of them is really considering. Walk the room and ask what surprised them.",
        students: "Record for each path: years in training, school costs, what's owed when payments start, and net position at 25 and at 30. Note the \"out of the red\" age.",
      },
      {
        time: "25-35 min",
        title: "Change one thing",
        teacher: "Ask each pair to change one setting and see what moves: the typical price after grants, living in a dorm, the share paid with loans, or a private college.",
        students: "Change one setting, record what happened, and explain why in one sentence.",
      },
      {
        time: "35-45 min",
        title: "What the numbers don't show",
        teacher: "Read the page's \"What this doesn't show\" section together. Ask: what matters to you that isn't on this chart? Steer toward the work itself, not only money.",
        students: "List two things that matter to their choice that the chart can't measure.",
      },
      {
        time: "45-50 min",
        title: "Exit ticket",
        teacher: "Collect the tickets. Revisit the opening vote: did anyone change their answer?",
        students: "Answer the exit ticket questions.",
      },
    ],
    tips: [
      "Keep it neutral. The goal is an informed choice, not talking anyone out of college. Many students will compare two college paths, and that's fine.",
      "Students headed to a four-year school can compare their intended major's job against construction management, which is also a degree.",
      "If the math gets heavy, have students focus on one number: the age each path gets out of the red.",
      "Works well in a math, economics or personal finance class too.",
    ],
    exitTicket: {
      prompts: [
        "The two paths I compared:",
        "Which was further ahead at 25, and by about how much:",
        "One thing that matters to me that the numbers don't show:",
      ],
      example: [
        "Electrician apprenticeship vs. a four-year degree in accounting",
        "The apprenticeship, because there were no loans and four extra years of pay",
        "I want a job where I'm not at a desk all day.",
      ],
    },
    worksheet: {
      title: "The money talk",
      intro: "Use College vs. Trades with our state selected.",
      items: [
        { q: "My guess: who is further ahead with money at 25, and why?", lines: 2 },
        { q: "Path A (trade):                                Path B (college job):", lines: 1 },
        { q: "Years in training (A / B):", lines: 1 },
        { q: "School costs and amount owed when payments start (A / B):", lines: 1 },
        { q: "Net position at 25 (A / B):", lines: 1 },
        { q: "Net position at 30, and the age each gets out of the red (A / B):", lines: 1 },
        { q: "The setting I changed, and what happened:", lines: 2 },
        { q: "Two things that matter to my choice that the chart doesn't show:", lines: 2 },
      ],
    },
    followUp: [
      "Students ready to act move on to Plan your next step.",
      "Share the parents page with families; it has the same state numbers in plain language.",
    ],
  },
  {
    slug: "plan-your-next-step",
    title: "Plan your next step",
    grades: "Grades 11-12",
    band: "decide",
    minutes: 50,
    oneLine: "Each student turns one career into a real plan: a route in, three dated steps, and a message to a real person.",
    leaveWith: "A saved Action Plan, three steps with dates on them, and a drafted message to a program, school or employer.",
    canStatements: [
      "I can choose a route into a career and explain why it fits me.",
      "I can set three specific steps with dates for the next month.",
      "I can write a short, professional message to someone who can help me.",
    ],
    asca: ["B-LS 7", "B-SMS 5", "B-SS 3", "B-SS 8"],
    crp: ["CRP 4", "CRP 10"],
    materials: [
      "One device per student",
      "One printed worksheet per student",
      "Optional: a list of local apprenticeship programs, technical colleges or employers your school works with",
    ],
    prep: [
      "Build one Action Plan yourself so you know the steps (about 5 minutes).",
      "Pick your state on the counselor page so the guide links point to your state.",
      "Students need a free account to save a plan (Google or email sign-in, ages 13 and up).",
      "Works best after Find your fit or The money talk, so students already have a career in mind.",
    ],
    steps: [
      {
        time: "0-5 min",
        title: "A dream vs. a plan",
        teacher: "Ask: what's the difference between \"I want to be an electrician\" and a plan? Draw out the answer: a route, dates, and a person to talk to.",
        students: "Write the one career they want to plan for.",
      },
      {
        time: "5-15 min",
        title: "Pick a route in",
        teacher: "Have students find their trade in the state field guide and read the ways in: school, apprenticeship or straight to work.",
        students: "Choose one route and write one reason it fits them.",
        link: { href: "state-guide", label: "field guide" },
      },
      {
        time: "15-30 min",
        title: "Build the Action Plan",
        teacher: "Walk the room. Make sure students enter a realistic timeline and the hours they can actually spend each week.",
        students: "Build and save an Action Plan for their career. Copy three steps from it onto the worksheet and give each a date in the next month.",
        link: { href: "/action-plan", label: "Action Plan" },
      },
      {
        time: "30-42 min",
        title: "Draft a message to a real person",
        teacher: "Have students pick one contact: an apprenticeship program, a technical college, or a local contractor. Read the sample message aloud. Students send it later, after you've looked it over, not during class.",
        students: "Find one real contact and draft a short message using the worksheet template. Swap with a partner for one suggestion.",
        link: { href: "/programs", label: "Find a Program" },
      },
      {
        time: "42-50 min",
        title: "Commit and exit ticket",
        teacher: "Collect the exit tickets and keep them. In two to four weeks, check in on the first step.",
        students: "Write their three dated steps on the exit ticket.",
      },
    ],
    tips: [
      "A student without a clear career yet: have them plan for their top quiz match. The habit of planning carries over.",
      "Keep messages short: who they are, what they're interested in, and one specific question.",
      "Students under 18: some job sites and apprenticeships have age limits. The field guide lists high school options that are open to them now.",
      "Download the plan's calendar file so the steps show up on a phone.",
    ],
    exitTicket: {
      prompts: [
        "The career I'm planning for, and my route in:",
        "My three steps, each with a date:",
        "The person I'll contact, and when:",
      ],
      example: [
        "Plumber, through a registered apprenticeship after graduation",
        "1) Ask the CTE teacher about the plumbing class by Oct 10. 2) Find two apprenticeship programs near me by Oct 17. 3) Ask about their application dates by Oct 24.",
        "The local plumbers' apprenticeship coordinator, by email on Oct 17",
      ],
    },
    worksheet: {
      title: "Plan your next step",
      intro: "Use our state's field guide and the Action Plan.",
      items: [
        { q: "The career I'm planning for:", lines: 1 },
        { q: "My route in (school, apprenticeship or straight to work), and why it fits me:", lines: 2 },
        { q: "Step 1 and date:", lines: 1 },
        { q: "Step 2 and date:", lines: 1 },
        { q: "Step 3 and date:", lines: 1 },
        { q: "One real person or program I'll contact:", lines: 1 },
        {
          q: "My message (Hi, my name is ___ and I'm a junior/senior at ___. I'm interested in ___. Could you tell me ___? Thank you, ___):",
          lines: 4,
        },
      ],
    },
    followUp: [
      "Check in two to four weeks later on step one. A short follow-up is what turns a plan into action.",
      "Share the parents page so families can back the plan at home.",
    ],
  },
];

export function getCounselorLesson(slug: string) {
  return COUNSELOR_LESSONS.find((l) => l.slug === slug);
}

// The counselor library's FAQ (/counselors/faq). Plain-text answers so the
// same words feed the page and its FAQPage structured data. Keep every
// answer true to the site as it is: check the privacy policy and the
// About page before changing anything about accounts, data or funding.

export type FaqItem = { id: string; q: string; a: string[]; links?: { label: string; href: string }[] };
export type FaqGroup = { title: string; items: FaqItem[] };

export const COUNSELOR_FAQ: FaqGroup[] = [
  {
    title: "About the Site",
    items: [
      {
        id: "free",
        q: "Is BreakGroundU really free?",
        a: [
          "Yes. There is no paywall and no plan to add one, the site runs no ads, and nothing is a paid placement. Every career, state guide, lesson plan and printable is free to use.",
          "BreakGroundU is an independent project built by Carter Neuman, who works in construction and built it because good, honest information for people starting out was hard to find.",
        ],
        links: [{ label: "About BreakGroundU", href: "/about" }],
      },
      {
        id: "college",
        q: "Does it steer students away from college?",
        a: [
          "No. It covers more than 100 construction careers, including ones that need a degree, like engineers, architects and project managers, alongside the trades. The College vs. Trades tool compares the cost and pay of both routes for every state, so students can see the trade-offs for themselves.",
        ],
        links: [{ label: "College vs. Trades", href: "/student-loan-roi" }],
      },
      {
        id: "paid-listings",
        q: "Do schools, programs or employers pay to be listed?",
        a: [
          "No. Training programs, apprenticeships and schools appear because they are real ways into the work, not because anyone paid. Careers are described as they are, hard parts included.",
        ],
      },
    ],
  },
  {
    title: "Students, Accounts and Privacy",
    items: [
      {
        id: "accounts",
        q: "Do students need an account?",
        a: [
          "Not for most of it. Career pages, concepts, every state field guide, the Georgia pathways page, College vs. Trades and this whole counselor library are open without signing in. Anyone can take the career quiz, but seeing the result takes a free account.",
          "Lessons, interview and exam prep, the Action Plan and a few other tools also need a free account, which saves progress. Students must be at least 13 to create one, and they sign in with an emailed code or with Google.",
        ],
        links: [{ label: "Privacy policy", href: "/privacy" }],
      },
      {
        id: "student-data",
        q: "What information do you collect about students?",
        a: [
          "Without an account, only anonymous traffic statistics, like which pages get read. With an account, the email used to sign in, plus what the student saves on the site: progress, quiz results, Action Plans and the state they pick.",
          "We never sell personal information, never use it for advertising, and only look at usage in totals, never individual students. The privacy policy lists everything.",
        ],
        links: [{ label: "Privacy policy", href: "/privacy" }],
      },
      {
        id: "school-usage",
        q: "Can I see whether my students are using it?",
        a: [
          "Yes, in totals. Make your school's own link in the library, share that instead of the plain address, and email us any time for the number of visits it brought in. We never see which students visited.",
        ],
        links: [{ label: "Make your school's link", href: "/counselors#school-link" }],
      },
    ],
  },
  {
    title: "Using It With Students",
    items: [
      {
        id: "grades",
        q: "What grades is it for?",
        a: [
          "High school students, adults changing careers, and the counselors, teachers and parents who help them. The lesson plans are written for grades 9-10 (explore) and 11-12 (compare and act). The site is not directed to children under 13.",
        ],
        links: [{ label: "Lesson plans", href: "/counselors/lessons" }],
      },
      {
        id: "standards",
        q: "Do the lesson plans line up with standards?",
        a: [
          "Each lesson plan lists the ASCA Student Standards (American School Counselor Association) and CTE Career Ready Practices (Advance CTE) it supports, along with goals, minute-by-minute steps, an exit ticket and a printable worksheet.",
        ],
        links: [{ label: "Lesson plans", href: "/counselors/lessons" }],
      },
      {
        id: "state-coming-soon",
        q: "My state's pathway page says \"Coming soon.\" What can I use now?",
        a: [
          "Every state already has a field guide: pay, which trades need a license, apprenticeships and training options. The pathway pages, which match high school CTE pathways to graduation credit and how to pay, are being built one state at a time, starting with Georgia. Tell us your state in the feedback form and it moves up the list.",
        ],
        links: [
          { label: "All state field guides", href: "/states" },
          { label: "Pathways", href: "/counselors/pathways" },
        ],
      },
      {
        id: "print-share",
        q: "Can I print pages or share them with students and families?",
        a: [
          "Yes. The poster, parent handout, field guides and lesson worksheets print cleanly on letter paper. Any page's link can go in an email, a newsletter or a career platform like Naviance or Xello, and the Families page has a paragraph ready to paste into a school newsletter.",
        ],
        links: [
          { label: "Printables", href: "/counselors/printables" },
          { label: "Families", href: "/counselors/families" },
        ],
      },
      {
        id: "chromebooks",
        q: "Will it work on school Chromebooks?",
        a: [
          "It is a regular website that works in any up-to-date browser, on laptops, Chromebooks and phones, with nothing to install. If your district's filter blocks it, ask IT to allow breakgroundu.com.",
        ],
        links: [{ label: "Accessibility", href: "/accessibility" }],
      },
    ],
  },
  {
    title: "Accuracy",
    items: [
      {
        id: "sources",
        q: "Where do the pay numbers and other facts come from?",
        a: [
          "State pay figures and most trade pay come from the U.S. Bureau of Labor Statistics (Occupational Employment and Wage Statistics). For office roles the government doesn't track separately, a career page uses salary surveys and names them. Licensing, programs and deadlines come from state agencies and the schools themselves, and each page shows its sources.",
        ],
      },
      {
        id: "current",
        q: "How current is it?",
        a: [
          "State guides and pathway pages show the date their facts were last checked, and pay figures show which year of data they come from. Pay is updated when the Bureau of Labor Statistics releases new figures, once a year, and dates like application windows are checked so that nothing past is shown as upcoming.",
        ],
      },
      {
        id: "mistake",
        q: "I found something wrong or out of date. How do I tell you?",
        a: [
          "Use the feedback form or email contact@breakgroundu.com. A real person reads every message, and corrections are fixed and re-dated.",
        ],
        links: [{ label: "Send feedback", href: "/counselors#feedback" }],
      },
    ],
  },
];

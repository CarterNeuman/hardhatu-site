import { pgTable, serial, text, integer, timestamp, unique, jsonb, date } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// The one table Phase 2 needs: a row per (user, piece of content) marking
// it done. Deliberately generic rather than one table per content type --
// "lesson", "actionPlanStep", or anything added later all fit the same
// shape, so a new content type never needs a schema change here.
//
// contentId is the content's own slug/id (e.g. a lesson's slug, or an
// Action Plan step's generated id) -- whatever the calling code already
// uses to identify that piece of content, not a new id invented here.
//
// The unique constraint on (userId, contentType, contentId) is what makes
// "mark complete" idempotent: re-marking the same thing complete updates
// the existing row's updatedAt instead of creating a duplicate. See
// lib/db/index.ts's upsertProgress for how that's used.
export const userProgress = pgTable(
  "user_progress",
  {
    id: serial("id").primaryKey(),
    // Clerk's user id (e.g. "user_2abc..."), never anything else -- this
    // table has no separate notion of "user," Clerk is the source of
    // truth for who someone is.
    userId: text("user_id").notNull(),
    contentType: text("content_type").notNull(), // "lesson" | "actionPlanStep" | ...
    contentId: text("content_id").notNull(),
    status: text("status").notNull().default("completed"),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    userContentUnique: unique("user_progress_user_content_unique").on(
      table.userId,
      table.contentType,
      table.contentId
    ),
  })
);

export type UserProgressRow = typeof userProgress.$inferSelect;

// One row per completed career-match quiz attempt. Separate from
// userProgress (that table tracks "done/not done" on existing content,
// this captures what the quiz actually told the person) -- the richest
// first-party signal the site collects, since it's a stated career
// interest tied to a real identity, not just a page view.
export const quizResults = pgTable("quiz_results", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  // The winning CAREER_CATEGORY_ORDER string, e.g. "Field & Trades".
  resultCategory: text("result_category").notNull(),
  // Up to MAX_MATCHES career ids the quiz surfaced on the result screen,
  // highest-scored first.
  matchedCareerIds: text("matched_career_ids").array().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type QuizResultRow = typeof quizResults.$inferSelect;

// One row per saved Action Plan "intake" -- the form answers that
// produce a Blueprint (buildActionPlan in lib/action-plan-generator.ts
// is a pure function of these plus the site's content), not the
// generated plan itself. The generated plan is never stored: it's
// cheap to regenerate from these inputs, and regenerating also means a
// resumed plan always reflects the site's current content (a career's
// pay figures updating, say) rather than a stale snapshot.
//
// Unique on (userId, category, careerId) -- that triple is this site's
// existing notion of "which plan," the same identity the day-by-day
// checkboxes already use for their user_progress contentId
// ("<category>:<careerId>:<dayIndex>", see ActionPlanBuilder). Building
// again for the same category+career upserts in place (an edit, not a
// new plan); a different category or career is a genuinely different
// plan and gets its own row, which is what lets one user save more
// than one Blueprint (e.g. Electrician and HVAC Technician side by
// side) -- see getActionPlansForUser in lib/db/index.ts.
//
// careerId is "general" (never an empty string) when no specific
// career was picked, matching the same convention the progress
// contentId already uses -- see upsertActionPlan.
//
// createdAt is deliberately excluded from upsertActionPlan's update
// set, so it stays pinned to when the plan was first built even after
// later edits -- the day-by-day calendar is generated starting from
// this date (see ActionPlanBuilder's resume effect), so a returning
// visitor's schedule reads as "day 6 of 14," not restarted from today.
export const actionPlans = pgTable(
  "action_plans",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    category: text("category").notNull(),
    careerId: text("career_id").notNull().default("general"),
    status: text("status").notNull().default("applying"), // "applying" | "browsing"
    location: text("location").notNull().default(""),
    hoursPerWeek: integer("hours_per_week").notNull().default(10),
    timelineWeeks: integer("timeline_weeks").notNull().default(2),
    certsHeld: text("certs_held").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    userCategoryCareerUnique: unique("action_plans_user_category_career_unique").on(
      table.userId,
      table.category,
      table.careerId
    ),
  })
);

export type ActionPlanRow = typeof actionPlans.$inferSelect;

// A generic event log, deliberately shaped to never need a migration for
// a new kind of event: every call site picks its own `event` name and
// passes whatever dimensions matter (contentId/contentType/category/
// state/source), with the full original payload also kept in `meta` so
// nothing is ever lost even if a dimension wasn't anticipated when this
// was written. Fed by POST /api/track, which lib/analytics.ts's
// trackEvent() calls alongside the GA4 event every call site already
// fires -- see that file for why both exist (GA4's own data retention is
// capped at 2 months; this table is the durable, first-party copy a
// partner/county report can actually be built from later).
//
// Deliberately NOT a firehose of every page view for every anonymous
// visitor -- GA4/Vercel Analytics already do that well and cheaply. This
// table is for the specific, bounded-cardinality things worth keeping
// forever: outbound clicks, which state guide got viewed, which tagged
// school link brought someone in, and quiz funnel steps. Never stores an
// IP address, user agent, or any free-text visitor input.
export const analyticsEvents = pgTable("analytics_events", {
  id: serial("id").primaryKey(),
  event: text("event").notNull(), // "program_click" | "live_job_click" | "state_guide_view" | "school_tag_visit" | "quiz_started" | "state_chosen" | ...
  contentId: text("content_id"),
  contentType: text("content_type"),
  category: text("category"),
  state: text("state"),
  source: text("source"),
  // Clerk's user id, only when the event was fired by a signed-in
  // request -- null for anonymous events, which is most of them.
  userId: text("user_id"),
  // The full original params object the call site passed, so an odd
  // shape or a future dimension nobody thought to add a column for is
  // still queryable (Postgres jsonb, not a flat string).
  meta: jsonb("meta"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type AnalyticsEventRow = typeof analyticsEvents.$inferSelect;

// One row per account, written by the Clerk webhook (app/api/webhooks/
// clerk/route.ts) on "user.created" and removed on "user.deleted". Exists
// so the analytics dashboard can count signups over time without asking
// Clerk: Neon otherwise only knows accounts that saved something.
// Deliberately holds no email, name or profile data (standing rule:
// analytics never hold names or emails) -- Clerk stays the source of
// truth for who someone is. Tracked from 2026-12-01; older accounts have
// no row here.
export const accountSignups = pgTable("account_signups", {
  userId: text("user_id").primaryKey(),
  // "google" | "email" (or another OAuth provider's name, if one is ever
  // added in Clerk).
  signupMethod: text("signup_method"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type AccountSignupRow = typeof accountSignups.$inferSelect;

// One row per signed-in account per day it opened the site -- only the
// date, never which pages. This is what answers "do people come back":
// an account with rows on two or more days returned. Written by POST
// /api/visit, which components/VisitPing.tsx calls at most once a day per
// browser. The day is Eastern time, so "a day" matches the site owner's.
export const accountVisits = pgTable(
  "account_visits",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    visitDate: date("visit_date")
      .notNull()
      .default(sql`(now() at time zone 'America/New_York')::date`),
  },
  (table) => ({
    userDayUnique: unique("account_visits_user_day_unique").on(table.userId, table.visitDate),
  })
);

export type AccountVisitRow = typeof accountVisits.$inferSelect;

// The state an account last picked (any state picker on the site), so a
// signed-in visitor's pick follows them to a new browser and the analytics
// dashboard can show where accounts say they are. It's whatever the person
// chose, not a verified location. One row per account; written by
// POST /api/my-state, which lib/my-state.ts's chooseState() calls.
export const accountStates = pgTable("account_states", {
  userId: text("user_id").primaryKey(),
  state: text("state").notNull(), // two-letter code, e.g. "GA"
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type AccountStateRow = typeof accountStates.$inferSelect;

// One row per counselor feedback form submission (components/
// CounselorFeedbackForm.tsx -> POST /api/counselor-feedback). Not tied to
// an account and not analytics: it's a message to the site owner, read on
// /admin/analytics. replyEmail is optional and only there so we can answer;
// the privacy policy's "Feedback You Send Us" section describes it. Free
// text is length-capped by the API route.
export const counselorFeedback = pgTable("counselor_feedback", {
  id: serial("id").primaryKey(),
  role: text("role"), // "counselor" | "cte_teacher" | "career_specialist" | "administrator" | "other"
  state: text("state"), // two-letter code, or null
  used: jsonb("used"), // string[] of library sections they've used
  usefulness: text("usefulness"), // "very" | "somewhat" | "not_yet" | "just_found"
  missing: text("missing"),
  comments: text("comments"),
  replyEmail: text("reply_email"),
  page: text("page"), // which library page the form was sent from
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type CounselorFeedbackRow = typeof counselorFeedback.$inferSelect;

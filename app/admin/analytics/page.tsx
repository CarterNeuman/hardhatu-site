import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import {
  getActiveUserCount,
  getCompletionCounts,
  getQuizResultCounts,
  getEventCounts,
  getEventTotal,
  getStateGuessAccuracy,
  getRecentCounselorFeedback,
} from "@/lib/db";
import { FEEDBACK_LABEL } from "@/lib/counselor-feedback";

// Internal-only dashboard, not linked from anywhere on the site. Gated to
// a single admin email (ADMIN_EMAIL in .env.local / Vercel env vars), not
// a real roles system -- there's one operator, this is deliberately the
// simplest thing that works, revisit if that ever changes.
//
// Always fetches fresh (no static caching): this is a live operational
// view, not content.
export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const user = await currentUser();
  const adminEmail = process.env.ADMIN_EMAIL;
  // Resolve the PRIMARY email specifically -- emailAddresses[0] is not
  // guaranteed to be the primary one once an account has more than one
  // address (e.g. email-code sign-up later linked to a Google account).
  const email =
    user?.emailAddresses?.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress ??
    user?.emailAddresses?.[0]?.emailAddress;

  if (!adminEmail || !email || email.toLowerCase() !== adminEmail.toLowerCase()) {
    redirect("/");
  }

  const [
    activeUsers,
    completions,
    quizCounts,
    quizStarted,
    programClicks,
    jobClicksByTrade,
    stateGuideViews,
    schoolTagVisits,
    guessAccuracy,
    feedback,
  ] = await Promise.all([
    getActiveUserCount(),
    getCompletionCounts(),
    getQuizResultCounts(),
    getEventTotal("quiz_started"),
    getEventCounts("program_click", "contentId"),
    getEventCounts("live_job_click", "category"),
    getEventCounts("state_guide_view", "state"),
    getEventCounts("school_tag_visit", "source"),
    getStateGuessAccuracy(),
    getRecentCounselorFeedback(50).catch(() => []),
  ]);

  const totalQuizAttempts = quizCounts.reduce((sum, row) => sum + row.count, 0);
  const guessAccuracyPct =
    guessAccuracy.total > 0 ? Math.round((guessAccuracy.matched / guessAccuracy.total) * 100) : null;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-4xl font-bold text-ink">Analytics</h1>
      <p className="mt-2 text-steel">
        Internal only. Aggregate engagement data from signed-in accounts, not raw traffic (see GA4/Vercel
        Analytics for that).
      </p>

      <section className="mt-10 border border-hairline bg-amber-soft px-6 py-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-steel">
          Signed-in users with any activity
        </p>
        <p className="mt-1 font-display text-4xl font-bold text-ink">{activeUsers}</p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink">Most-Completed Content</h2>
        <p className="mt-1 text-sm text-steel">
          Distinct users who marked each item done. This is the "actually used," not "viewed," number.
        </p>
        <table className="mt-4 w-full border border-hairline text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-paper">
              <th className="px-3 py-2 font-semibold text-ink">Type</th>
              <th className="px-3 py-2 font-semibold text-ink">Content ID</th>
              <th className="px-3 py-2 font-semibold text-ink">Completions</th>
            </tr>
          </thead>
          <tbody>
            {completions.map((row) => (
              <tr key={`${row.contentType}-${row.contentId}`} className="border-b border-hairline">
                <td className="px-3 py-2 text-steel">{row.contentType}</td>
                <td className="px-3 py-2 text-ink">{row.contentId}</td>
                <td className="px-3 py-2 font-semibold text-navy">{row.count}</td>
              </tr>
            ))}
            {completions.length === 0 && (
              <tr>
                <td className="px-3 py-3 text-steel" colSpan={3}>
                  No completions yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink">Career Quiz Results, by Category</h2>
        <p className="mt-1 text-sm text-steel">
          {totalQuizAttempts} saved attempt{totalQuizAttempts === 1 ? "" : "s"} from signed-in users (quiz
          takers who weren't signed in aren't captured here).
        </p>
        <table className="mt-4 w-full border border-hairline text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-paper">
              <th className="px-3 py-2 font-semibold text-ink">Category</th>
              <th className="px-3 py-2 font-semibold text-ink">Times matched</th>
            </tr>
          </thead>
          <tbody>
            {quizCounts.map((row) => (
              <tr key={row.resultCategory} className="border-b border-hairline">
                <td className="px-3 py-2 text-ink">{row.resultCategory}</td>
                <td className="px-3 py-2 font-semibold text-navy">{row.count}</td>
              </tr>
            ))}
            {quizCounts.length === 0 && (
              <tr>
                <td className="px-3 py-3 text-steel" colSpan={2}>
                  No quiz results saved yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <p className="mt-3 text-sm text-steel">
          {quizStarted} quiz attempt{quizStarted === 1 ? "" : "s"} started in total (signed in or not) vs.{" "}
          {totalQuizAttempts} completed and saved above. These aren't a clean before/after of the exact same
          pool (completions here only count signed-in savers), so treat the gap as directional, not exact.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink">Program Click-Throughs</h2>
        <p className="mt-1 text-sm text-steel">
          Outbound clicks to a program's own website, by program id. This is the "how many did you send
          me" number for a program/referral conversation.
        </p>
        <table className="mt-4 w-full border border-hairline text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-paper">
              <th className="px-3 py-2 font-semibold text-ink">Program</th>
              <th className="px-3 py-2 font-semibold text-ink">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {programClicks.map((row) => (
              <tr key={String(row.key)} className="border-b border-hairline">
                <td className="px-3 py-2 text-ink">{row.key}</td>
                <td className="px-3 py-2 font-semibold text-navy">{row.count}</td>
              </tr>
            ))}
            {programClicks.length === 0 && (
              <tr>
                <td className="px-3 py-3 text-steel" colSpan={2}>
                  No program clicks logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink">Live Job Search Clicks, by Trade</h2>
        <p className="mt-1 text-sm text-steel">
          Outbound clicks on a live job listing shown in the Action Plan, grouped by the trade searched.
        </p>
        <table className="mt-4 w-full border border-hairline text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-paper">
              <th className="px-3 py-2 font-semibold text-ink">Trade</th>
              <th className="px-3 py-2 font-semibold text-ink">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {jobClicksByTrade.map((row) => (
              <tr key={String(row.key)} className="border-b border-hairline">
                <td className="px-3 py-2 text-ink">{row.key}</td>
                <td className="px-3 py-2 font-semibold text-navy">{row.count}</td>
              </tr>
            ))}
            {jobClicksByTrade.length === 0 && (
              <tr>
                <td className="px-3 py-3 text-steel" colSpan={2}>
                  No live job clicks logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink">State Guide Views</h2>
        <p className="mt-1 text-sm text-steel">
          Which state field guides are actually getting read, most-viewed first. Useful both for a
          district/sponsor pitch and for deciding which state to court next.
        </p>
        <table className="mt-4 w-full border border-hairline text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-paper">
              <th className="px-3 py-2 font-semibold text-ink">State</th>
              <th className="px-3 py-2 font-semibold text-ink">Views</th>
            </tr>
          </thead>
          <tbody>
            {stateGuideViews.map((row) => (
              <tr key={String(row.key)} className="border-b border-hairline">
                <td className="px-3 py-2 text-ink">{row.key}</td>
                <td className="px-3 py-2 font-semibold text-navy">{row.count}</td>
              </tr>
            ))}
            {stateGuideViews.length === 0 && (
              <tr>
                <td className="px-3 py-3 text-steel" colSpan={2}>
                  No state guide views logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink">Tagged School/Counselor Visits</h2>
        <p className="mt-1 text-sm text-steel">
          Visits that arrived via a link built with the School Link tool (/counselors), grouped by school.
        </p>
        <table className="mt-4 w-full border border-hairline text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-paper">
              <th className="px-3 py-2 font-semibold text-ink">School</th>
              <th className="px-3 py-2 font-semibold text-ink">Visits</th>
            </tr>
          </thead>
          <tbody>
            {schoolTagVisits.map((row) => (
              <tr key={String(row.key)} className="border-b border-hairline">
                <td className="px-3 py-2 text-ink">{row.key}</td>
                <td className="px-3 py-2 font-semibold text-navy">{row.count}</td>
              </tr>
            ))}
            {schoolTagVisits.length === 0 && (
              <tr>
                <td className="px-3 py-3 text-steel" colSpan={2}>
                  No tagged school visits logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="mt-10 border border-hairline bg-amber-soft px-6 py-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-steel">
          How accurate is the IP-based state guess?
        </p>
        <p className="mt-1 font-display text-4xl font-bold text-ink">
          {guessAccuracyPct === null ? "No data yet" : `${guessAccuracyPct}%`}
        </p>
        <p className="mt-1 text-sm text-steel">
          Share of visitors who picked a state that matched Vercel's own guess, out of {guessAccuracy.total}{" "}
          pick{guessAccuracy.total === 1 ? "" : "s"} where a guess existed first.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink">Counselor Feedback</h2>
        <p className="mt-1 text-sm text-steel">
          The latest {feedback.length} message{feedback.length === 1 ? "" : "s"} from the counselor library&apos;s feedback form, newest first.
        </p>
        <div className="mt-4 space-y-4">
          {feedback.map((f) => (
            <article key={f.id} className="border border-hairline bg-white px-4 py-3 text-sm">
              <p className="text-steel">
                {f.createdAt.toLocaleDateString("en-US", { timeZone: "America/New_York" })}
                {f.role ? ` · ${FEEDBACK_LABEL[f.role] ?? f.role}` : ""}
                {f.state ? ` · ${f.state}` : ""}
                {f.usefulness ? ` · ${FEEDBACK_LABEL[f.usefulness] ?? f.usefulness}` : ""}
                {f.page ? ` · from ${f.page}` : ""}
              </p>
              {Array.isArray(f.used) && f.used.length > 0 && (
                <p className="mt-1 text-steel">Used: {(f.used as string[]).map((u) => FEEDBACK_LABEL[u] ?? u).join(", ")}</p>
              )}
              {f.missing && (
                <p className="mt-2 whitespace-pre-wrap text-ink">
                  <span className="font-semibold">Missing: </span>
                  {f.missing}
                </p>
              )}
              {f.comments && (
                <p className="mt-2 whitespace-pre-wrap text-ink">
                  <span className="font-semibold">Comments: </span>
                  {f.comments}
                </p>
              )}
              {f.replyEmail && (
                <p className="mt-2">
                  <a href={`mailto:${f.replyEmail}`} className="font-semibold text-navy hover:underline">
                    Reply to {f.replyEmail}
                  </a>
                </p>
              )}
            </article>
          ))}
          {feedback.length === 0 && <p className="text-sm text-steel">No feedback yet.</p>}
        </div>
      </section>
    </div>
  );
}

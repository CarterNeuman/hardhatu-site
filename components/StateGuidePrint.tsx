import type { StateGuide } from "@/lib/state-guides";
import type { TradeView } from "@/components/TradeExplorer";
import { PrintMasthead } from "@/components/PrintMasthead";

// The paper version of a state guide. Hidden on screen; when printing, the
// screen layout is hidden and this renders instead, so the printout can be
// a calm, compact document rather than the interactive page squeezed onto
// paper.
//
// Parts are tagged so the print chooser (StateGuidePrintMenu) can leave
// things out for one print:
//   data-print-part="overview"  summary, tables and reference sections
//   data-print-part="sources"   the numbered source list
//   data-print-part="trades"    the trade write-ups
//   data-print-trade="<slug>"   a trade's block and its table rows
//   .pg-detail                  full write-up, off unless asked for
// With no choices (plain Ctrl+P) it prints the whole guide, compact.

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

const LICENSE_SHORT = {
  contractor: "License: business only",
  "journeyman-and-master": "License: journeyman + master",
  "worker-certification": "License: worker certification",
  none: "No state license",
} as const;

const LICENSE_TABLE = {
  contractor: "Business license only",
  "journeyman-and-master": "Journeyman + master",
  "worker-certification": "Worker certification",
  none: "None",
} as const;

const KIND = {
  union: "Union apprenticeship",
  "open-shop": "Non-union apprenticeship",
  college: "Technical college",
  "free-training": "Free training",
  "high-school": "High school",
} as const;

const shortUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export type GuideStats = {
  totalJobs: number;
  totalOpenings: number;
  licensed: number;
  licenseNote: string;
  updated: string;
  rpp: number;
};

export function StateGuidePrint({ g, trades, stats }: { g: StateGuide; trades: TradeView[]; stats: GuideStats }) {
  const n = trades.length;
  return (
    <div className="bgu-guide-print hidden text-black print:block">
      <PrintMasthead
        kicker="State field guide · Construction trades"
        title={`Construction careers in ${g.name}`}
        subtitle={g.intro}
        meta={[`Updated ${stats.updated}`, `${n} trades`, "Pay, licensing and real local ways in"]}
      />

      <section data-print-part="overview" className="pg-section">
        <dl className="pg-stats">
          <Stat value={`${Math.round(stats.totalJobs / 1000)}k`} label={`Jobs in these ${n} trades`} note={`State estimate, ${g.outlookPeriod.slice(0, 4)}`} />
          <Stat value={stats.totalOpenings.toLocaleString("en-US")} label="Openings a year" note={`Projected, ${g.outlookPeriod}`} />
          <Stat value={`${stats.licensed} of ${n}`} label="Trades with a state license" note={stats.licenseNote} />
          <Stat value={g.costMarker.value} label={g.costMarker.label} note={g.costMarker.note} />
        </dl>

        <h2 className="pg-h2">The short version</h2>
        <ol className="pg-list pg-ol">
          {g.quickTakeaways.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </section>

      <section data-print-part="trades" className="pg-section">
        <h2 className="pg-h2">The trades</h2>
        <p className="pg-note">
          Yearly pay in {g.name} for full-time work, before overtime: starting out, 5 years in and 10 years in. Ways in are real {g.name} programs;
          the full guide online lists every one.
        </p>
        <div className="mt-[0.12in]">
          {trades.map((t) => (
            <TradeBlock key={t.slug} t={t} stateName={g.name} endYear={g.outlookPeriod.slice(-4)} />
          ))}
        </div>
      </section>

      <section data-print-part="overview" className="pg-section">
        <h2 className="pg-h2">Pay side by side</h2>
        <p className="pg-note">
          Yearly pay for full-time work in {g.name}, before taxes and overtime. Prices here run{" "}
          {Math.abs(stats.rpp - 100) < 0.5 ? "about even with" : `${Math.abs(stats.rpp - 100).toFixed(1)}% ${stats.rpp > 100 ? "above" : "below"}`} the national average.
          Starting out is the 10th percentile, 5 years in the median, 10 years in the 75th percentile: a fair guide, not a promise.
        </p>
        <table className="pg-table">
          <thead>
            <tr>
              <th className="text-left">Trade</th>
              <th>Starting</th>
              <th>5 years</th>
              <th>10 years</th>
              <th>20 years</th>
              <th>U.S. median</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t) => (
              <tr key={t.slug} data-print-trade={t.slug}>
                <td className="text-left font-semibold">
                  {t.name}
                  {t.usesNational ? "*" : ""}
                </td>
                <td>{usd(t.pay.start)}</td>
                <td className="font-semibold">{usd(t.pay.five)}</td>
                <td>{usd(t.pay.ten)}</td>
                <td>{usd(t.pay.twenty)}</td>
                <td className="text-steel">{usd(t.nationalMedian)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="pg-small mt-[0.06in]">
          <span className="font-semibold">Overtime comes on top.</span> {g.overtimeNote}
          {trades.some((t) => t.usesNational) ? ` * U.S. figures: BLS publishes no ${g.name} estimate for this trade.` : ""}
        </p>

        <h2 className="pg-h2">How licensing works in {g.name}</h2>
        <p className="pg-note">{g.licensingOverview}</p>
        <table className="pg-table pg-table-text">
          <thead>
            <tr>
              <th className="w-[1.35in] text-left">Trade</th>
              <th className="w-[1.25in] text-left">State license?</th>
              <th className="text-left">What it takes</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t) => (
              <tr key={t.slug} data-print-trade={t.slug}>
                <td className="font-semibold">{t.name}</td>
                <td>{LICENSE_TABLE[t.stateLicense]}</td>
                <td>{t.licenseSummary}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="pg-small mt-[0.06in]">
          Summarized from the state&rsquo;s own rules as of {stats.updated}. Rules change, so confirm with the agency before applying. A guide, not
          legal advice.
        </p>

        <div className="pg-callout print-keep">
          <h2 className="pg-h3">Safety, honestly</h2>
          <p>{g.safety.note}</p>
        </div>

        <h2 className="pg-h2">Starting your own business</h2>
        <p className="pg-note">{g.business.lead}</p>
        <div className="pg-two">
          <div className="print-keep">
            <h3 className="pg-h3">The upside</h3>
            <ul className="pg-list">
              {g.business.upside.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          <div className="print-keep">
            <h3 className="pg-h3">The risk</h3>
            <ul className="pg-list">
              {g.business.risks.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-[0.06in]">
          <span className="font-semibold">{g.business.path.split(":")[0]}:</span>
          {g.business.path.slice(g.business.path.indexOf(":") + 1)}
        </p>

        <h2 className="pg-h2">For high school students</h2>
        <FactList items={g.highSchool} />

        <h2 className="pg-h2">For adults and career changers</h2>
        <FactList items={g.adults} />
      </section>

      <section data-print-part="sources" className="pg-section">
        <h2 className="pg-h2">Sources</h2>
        <ol className="pg-sources">
          {[...g.sources, g.outlookSource].filter((s, i, all) => all.findIndex((x) => x.url === s.url) === i).map((s) => (
            <li key={s.url}>
              {s.label} <span className="text-steel">{shortUrl(s.url)}</span>
            </li>
          ))}
        </ol>
        <p className="pg-small mt-[0.08in]">
          Program and school details link to each organization&rsquo;s own site in the online guide. BreakGroundU isn&rsquo;t affiliated with any program
          or agency listed, and no one paid to be included. Spot something out of date? contact@breakgroundu.com
        </p>
      </section>
    </div>
  );
}

function Stat({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div>
      <dd className="font-display text-[17pt] font-bold leading-none text-black">{value}</dd>
      <dt className="mt-1 text-[7.5pt] leading-snug text-steel">
        <span className="block font-semibold text-black">{label}</span>
        {note}
      </dt>
    </div>
  );
}

function TradeBlock({ t, stateName, endYear }: { t: TradeView; stateName: string; endYear: string }) {
  const outlook = t.outlook;
  return (
    <article data-print-trade={t.slug} className="pg-trade">
      <div className="print-keep">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[13pt] font-bold leading-tight text-black">{t.name}</h3>
          <p className="shrink-0 text-[7.5pt] font-semibold uppercase tracking-[0.08em] text-navy/80">{LICENSE_SHORT[t.stateLicense]}</p>
        </div>
        <p className="text-steel">{t.oneLine}</p>
        <p className="mt-[0.04in]">
          <span className="font-semibold">Pay:</span> {usd(t.pay.start)} starting · {usd(t.pay.five)} at 5 years · {usd(t.pay.ten)} at 10 years
          {outlook ? (
            <span className="text-steel">
              {" "}
              · {outlook.openingsPerYear.toLocaleString("en-US")} openings a year, {outlook.growthPct >= 0 ? "+" : ""}
              {outlook.growthPct}% by {endYear}
            </span>
          ) : null}
        </p>
        <div className="pg-compact-only mt-[0.03in]">
          <p className="font-semibold">
            Ways in{t.training.length > 2 ? <span className="font-normal text-steel"> (top 2 of {t.training.length}; all in the online guide)</span> : null}
          </p>
          <ul className="pg-ways">
            {t.training.slice(0, 2).map((o) => (
              <li key={o.name}>
                {o.name}
                <span className="text-steel">
                  {" "}
                  · {KIND[o.kind]}
                  {o.where ? ` · ${o.where}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pg-detail">
        <p className="mt-[0.06in]">
          <span className="font-semibold">Licensing in {stateName}:</span> {t.licenseSummary}
        </p>
        {t.licenseSteps.length > 0 && (
          <ol className="pg-list pg-ol mt-[0.04in]">
            {t.licenseSteps.map((s) => (
              <li key={s.title}>
                <span className="font-semibold">{s.title}.</span> {s.detail}
              </li>
            ))}
          </ol>
        )}
        {t.hardParts.length > 0 && (
          <>
            <p className="mt-[0.06in] font-semibold">The hard parts</p>
            <ul className="pg-list">
              {t.hardParts.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-[0.06in] font-semibold">Ways in</p>
        <ul className="pg-list">
          {t.training.map((o) => (
            <li key={o.name} className="print-keep">
              <span className="font-semibold">{o.name}</span> <span className="text-steel">({KIND[o.kind]}, {o.where})</span>. {o.detail}
              {o.url ? <span className="text-steel"> {shortUrl(o.url)}</span> : null}
            </li>
          ))}
        </ul>
        {t.credentials.length > 0 && (
          <p className="mt-[0.06in]">
            <span className="font-semibold">Credentials that help:</span> {t.credentials.join(", ")}.
          </p>
        )}
        <p className="mt-[0.06in]">
          <span className="font-semibold">Overtime:</span> {t.overtime}
        </p>
        <p className="mt-[0.06in]">
          <span className="font-semibold">Your own business someday:</span> {t.ownBusiness}
        </p>
        {t.payNote && <p className="pg-small mt-[0.04in]">{t.payNote}</p>}
      </div>
    </article>
  );
}

function FactList({ items }: { items: { title: string; detail: string; source: { label: string; url: string } }[] }) {
  return (
    <ul className="pg-facts">
      {items.map((f) => (
        <li key={f.title} className="print-keep">
          <span className="font-semibold">{f.title}.</span> {f.detail} <span className="pg-small">Source: {f.source.label}.</span>
        </li>
      ))}
    </ul>
  );
}

"use client";

import { useMyState } from "@/lib/my-state";

// The numbers block on /for-parents: starting and typical pay for three
// common trades, what moving up pays, and four years of in-state public
// tuition, for the visitor's chosen state (or the IP guess, or the U.S.
// when there's neither). All figures are worked out on the server from
// lib/state-pay-data.ts and passed in, so the browser gets only this table.

export type PayRow = { label: string; start: number; typical: number };
export type StatePay = {
  code: string;
  name: string;
  national: boolean; // true when BLS had no state figure for some row
  trades: PayRow[];
  ladder: PayRow[];
  tuition4: number;
  tuitionNational: boolean;
};

const usd = (n: number) => `$${Math.round(n / 1000).toLocaleString("en-US")}K`;

export function ParentPayNumbers({ byState, us }: { byState: StatePay[]; us: StatePay }) {
  const { chosen, detected } = useMyState();
  const s = byState.find((x) => x.code === chosen) ?? byState.find((x) => x.code === detected) ?? us;
  const where = s.code === "US" ? "the U.S." : s.name;

  return (
    <div className="mt-5 grid gap-4 md:grid-cols-[1.4fr_1fr]">
      <div className="rounded-lg border border-hairline bg-white p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-clay">Pay in {where}, per year</p>
        <table className="mt-3 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-hairline text-xs text-steel">
              <th scope="col" className="py-2 font-semibold">Trade</th>
              <th scope="col" className="py-2 text-right font-semibold">Starting out</th>
              <th scope="col" className="py-2 text-right font-semibold">Typical</th>
            </tr>
          </thead>
          <tbody>
            {s.trades.map((r) => (
              <tr key={r.label} className="border-b border-hairline last:border-0">
                <th scope="row" className="py-2 font-semibold text-ink">{r.label}</th>
                <td className="py-2 text-right tabular-nums text-ink">{usd(r.start)}</td>
                <td className="py-2 text-right font-semibold tabular-nums text-ink">{usd(r.typical)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-clay">Moving up</p>
        <ul className="mt-2 space-y-1 text-sm">
          {s.ladder.map((r) => (
            <li key={r.label} className="flex justify-between gap-3">
              <span className="text-ink">{r.label}</span>
              <span className="font-semibold tabular-nums text-ink">typically {usd(r.typical)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col justify-between rounded-lg bg-ink p-5 text-paper">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#F2C200]">For comparison</p>
          <p className="mt-2 font-display text-4xl font-bold">{usd(s.tuition4)}</p>
          <p className="mt-1 text-sm leading-relaxed text-paper/85">
            Four years of tuition and fees at a public college in {s.tuitionNational ? "the U.S. (average)" : where}, before
            financial aid and before room and board.
          </p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-paper/85">
          An apprentice is paid from the first day of training instead, and gets raises as their skills grow.
        </p>
      </div>
      <p className="text-xs leading-relaxed text-steel md:col-span-2">
        &ldquo;Starting out&rdquo; is what the lowest-paid 10% earn, a fair stand-in for a first-year worker; &ldquo;typical&rdquo; is
        the median. Pay: BLS Occupational Employment and Wage Statistics, May 2025
        {s.national ? " (U.S. figures where BLS publishes none for the state)" : ""}. Tuition: College Board, Trends in College
        Pricing 2025.
      </p>
    </div>
  );
}

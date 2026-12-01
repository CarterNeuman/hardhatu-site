"use client";

// Runs one print with temporary rules. The rules (plain CSS, usually
// display:none on parts the person left out) live in a <style> tag that
// exists only for this print and is removed on afterprint, so a later
// Ctrl+P prints the page's default version again.
export function printWith(css: string) {
  const style = document.createElement("style");
  style.id = "bgu-print-job";
  style.media = "print";
  style.textContent = css;
  document.getElementById("bgu-print-job")?.remove();
  document.head.appendChild(style);

  const cleanup = () => {
    style.remove();
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  // Let the browser apply the rules before the print dialog snapshots the page.
  window.setTimeout(() => window.print(), 60);
}

// ---- State guides -------------------------------------------------------

export type GuidePrintChoice = {
  // Trades to print (their blocks and their table rows); null means all.
  trades: string[] | null;
  // The trade write-ups section at all (off for the summary printout).
  tradeBlocks: boolean;
  // Front matter and reference sections (short version, pay and licensing
  // tables, safety, business, school and adult options).
  overview: boolean;
  // Full trade write-ups (license route, hard parts, every way in) instead
  // of the one-block summary.
  details: boolean;
  sources: boolean;
};

const attr = (s: string) => s.replace(/["\\]/g, "");

export function guidePrintCss(c: GuidePrintChoice): string {
  const rules: string[] = [];
  if (c.trades) {
    const keep = c.trades.map((s) => `[data-print-trade="${attr(s)}"]`).join(",");
    rules.push(c.trades.length ? `[data-print-trade]:not(${keep}){display:none!important}` : `[data-print-trade]{display:none!important}`);
  }
  if (!c.tradeBlocks) rules.push(`[data-print-part="trades"]{display:none!important}`);
  if (!c.overview) rules.push(`[data-print-part="overview"]{display:none!important}`);
  if (c.details) rules.push(`.pg-detail{display:block!important}`, `.pg-compact-only{display:none!important}`);
  if (!c.sources) rules.push(`[data-print-part="sources"]{display:none!important}`);
  return rules.join("\n");
}

export function printGuide(c: GuidePrintChoice) {
  printWith(guidePrintCss(c));
}

// Rough page count for the chooser, in Letter pages. Weights measured from
// the Georgia guide's paper layout (Dec 2026): header 0.22, front matter
// 0.4, reference sections 1.7 plus the table rows (2.0 for all 25 trades),
// each trade 0.155 compact or 0.6 in full, sources 0.42; then 8% for
// imperfect page breaks. Other states run close; it's shown as "About N".
export function estimateGuidePages(c: GuidePrintChoice, totalTrades: number): number {
  const picked = c.trades ? c.trades.length : totalTrades;
  const share = totalTrades ? picked / totalTrades : 0;
  let pages = 0.22;
  if (c.overview) pages += 0.4 + 1.7 + 2.0 * share;
  if (c.tradeBlocks && picked > 0) pages += 0.1 + picked * (c.details ? 0.6 : 0.155);
  if (c.sources) pages += 0.42;
  return Math.max(1, Math.ceil(pages * 1.08));
}

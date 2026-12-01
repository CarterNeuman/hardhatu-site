"use client";

import { useEffect, useId, useRef, useState } from "react";
import { estimateGuidePages, printGuide, type GuidePrintChoice } from "@/lib/print-job";

// The state guide's Print button. Opens a small panel to choose what goes
// on paper: the whole guide, a one-page-ish summary, or hand-picked
// trades, with switches for full trade detail and the source list. Shows a
// page estimate before printing. Ctrl+P without the panel still prints the
// whole guide in its compact form.

type Mode = "whole" | "summary" | "pick";
type Saved = { mode: Mode; picked: string[]; overview: boolean; details: boolean; sources: boolean };

const STORE = "bgu-guide-print";

export function StateGuidePrintMenu({ trades }: { trades: { slug: string; name: string }[] }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("whole");
  const [picked, setPicked] = useState<string[]>([]);
  const [overview, setOverview] = useState(false);
  const [details, setDetails] = useState(false);
  const [sources, setSources] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // Restore the last choice for this visit.
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(STORE) ?? "null") as Saved | null;
      if (s) {
        setMode(s.mode);
        setPicked(s.picked.filter((p) => trades.some((t) => t.slug === p)));
        setOverview(s.overview);
        setDetails(s.details);
        setSources(s.sources);
      }
    } catch {
      /* storage unavailable: defaults are fine */
    }
  }, [trades]);

  // Close on Escape or a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  function openPanel() {
    // Pre-check the trade that's open on the page if nothing is picked yet.
    if (picked.length === 0) {
      const shown = document.querySelector<HTMLElement>('[role="tabpanel"]:not(.hidden)');
      const slug = shown?.id.replace(/^panel-/, "");
      if (slug && trades.some((t) => t.slug === slug)) setPicked([slug]);
    }
    setOpen((o) => !o);
  }

  const choice: GuidePrintChoice =
    mode === "whole"
      ? { trades: null, tradeBlocks: true, overview: true, details, sources }
      : mode === "summary"
        ? { trades: null, tradeBlocks: false, overview: true, details: false, sources }
        : { trades: picked, tradeBlocks: true, overview, details, sources };
  const pages = estimateGuidePages(choice, trades.length);
  const nothing = mode === "pick" && picked.length === 0 && !overview;

  function go() {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ mode, picked, overview, details, sources } satisfies Saved));
    } catch {
      /* ignore */
    }
    setOpen(false);
    printGuide(choice);
  }

  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={openPanel}
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex items-center gap-2 rounded-sm bg-[#F2C200] px-4 py-2 text-sm font-bold text-ink hover:brightness-95"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M6 14h12v7H6z" />
        </svg>
        Print or save as PDF
        <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} fill="currentColor">
          <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" />
        </svg>
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Choose what to print"
          className="absolute left-0 top-full z-30 mt-2 w-[min(23rem,calc(100vw-3rem))] border border-hairline bg-white p-4 text-left text-ink shadow-[0_12px_32px_rgba(28,43,51,0.18)]"
        >
          <fieldset>
            <legend className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">What to print</legend>
            <div className="mt-2 space-y-1">
              <ModeRow checked={mode === "whole"} onChange={() => setMode("whole")} title="Whole guide" note="Every trade, plus pay, licensing and schools" />
              <ModeRow checked={mode === "summary"} onChange={() => setMode("summary")} title="Summary" note="The short version and the reference tables" />
              <ModeRow checked={mode === "pick"} onChange={() => setMode("pick")} title="Choose trades" note="Only the trades you check" />
            </div>
          </fieldset>

          {mode === "pick" && (
            <div className="mt-3 border-t border-hairline pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-steel">
                  {picked.length} of {trades.length} picked
                </span>
                <span className="space-x-3">
                  <button type="button" className="font-semibold text-navy hover:underline" onClick={() => setPicked(trades.map((t) => t.slug))}>
                    All
                  </button>
                  <button type="button" className="font-semibold text-navy hover:underline" onClick={() => setPicked([])}>
                    Clear
                  </button>
                </span>
              </div>
              <ul className="mt-2 grid max-h-48 grid-cols-2 gap-x-3 gap-y-1 overflow-y-auto pr-1 text-[13px]">
                {trades.map((t) => (
                  <li key={t.slug}>
                    <label className="flex cursor-pointer items-start gap-1.5 leading-tight">
                      <input type="checkbox" className="mt-0.5 accent-navy" checked={picked.includes(t.slug)} onChange={() => toggle(t.slug)} />
                      <span>{t.name}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <Check checked={overview} onChange={setOverview} label="Add the guide overview and tables" />
            </div>
          )}

          <div className="mt-3 space-y-1 border-t border-hairline pt-3">
            <Check checked={details && mode !== "summary"} disabled={mode === "summary"} onChange={setDetails} label="Full detail for each trade" />
            <Check checked={sources} onChange={setSources} label="Source list" />
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-xs text-steel" aria-live="polite">
              {nothing ? "Pick at least one trade" : `About ${pages} ${pages === 1 ? "page" : "pages"}`}
            </p>
            <button
              type="button"
              onClick={go}
              disabled={nothing}
              className="rounded-sm bg-navy px-4 py-2 text-sm font-bold text-paper hover:bg-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Print
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ModeRow({ checked, onChange, title, note }: { checked: boolean; onChange: () => void; title: string; note: string }) {
  return (
    <label className={`flex cursor-pointer items-start gap-2.5 border px-2.5 py-2 ${checked ? "border-navy/40 bg-paper/60" : "border-transparent hover:bg-paper/40"}`}>
      <input type="radio" name="guide-print-mode" className="mt-1 accent-navy" checked={checked} onChange={onChange} />
      <span className="leading-tight">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-xs text-steel">{note}</span>
      </span>
    </label>
  );
}

function Check({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <label className={`mt-2 flex items-center gap-2 text-sm ${disabled ? "text-steel/60" : "cursor-pointer"}`}>
      <input type="checkbox" className="accent-navy" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

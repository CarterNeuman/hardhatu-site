"use client";

import { useEffect, useState } from "react";
import { HardHatMark } from "@/components/Header";

// The branded top of every printed BreakGroundU page. Hidden on screen.
//  - Pages with their own print layout render <PrintMasthead> with a title
//    and kicker (state guides, lessons).
//  - Every other page gets <SitePrintMasthead> (brand strip only) from the
//    root layout. It steps aside automatically when the page
//    renders its own masthead or opts out (data-print-masthead="none").
// Colors are the site palette at low strength: a hairline rule with a
// short amber tab, small navy/steel labels. Body text stays black.

function usePrintContext() {
  const [ctx, setCtx] = useState<{ url: string; date: string }>({ url: "breakgroundu.com", date: "" });
  useEffect(() => {
    const update = () =>
      setCtx({
        url: `breakgroundu.com${window.location.pathname === "/" ? "" : window.location.pathname}`,
        date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      });
    update();
    window.addEventListener("beforeprint", update);
    return () => window.removeEventListener("beforeprint", update);
  }, []);
  return ctx;
}

export function PrintMasthead({
  kicker,
  title,
  subtitle,
  meta = [],
  site = false,
}: {
  kicker?: string;
  title?: string;
  subtitle?: string;
  meta?: string[];
  site?: boolean;
}) {
  const { url, date } = usePrintContext();
  return (
    <div data-print-masthead={site ? "site" : "page"} className="bgu-print-masthead hidden print:block">
      <div className="flex items-end justify-between gap-6">
        <div className="flex items-center gap-2 font-display text-[19pt] font-bold leading-none tracking-tight text-black">
          <HardHatMark size={22} />
          <span>
            breakground<span className="text-amber">U</span>
          </span>
        </div>
        <p className="text-right text-[7.5pt] leading-snug text-steel">
          {url}
          {date && (
            <>
              <br />
              Printed {date}
            </>
          )}
        </p>
      </div>
      <div className="relative mt-2 h-px bg-hairline">
        <span className="absolute left-0 top-[-1px] h-[3px] w-12 bg-amber/70" />
      </div>
      {(kicker || title) && (
        <div className="mt-5">
          {kicker && <p className="text-[7.5pt] font-semibold uppercase tracking-[0.18em] text-navy/80">{kicker}</p>}
          {title && <h1 className="mt-1 font-display text-[24pt] font-bold leading-[1.05] text-black">{title}</h1>}
          {subtitle && <p className="mt-2 max-w-[6.4in] text-[10pt] leading-relaxed text-black">{subtitle}</p>}
          {meta.length > 0 && <p className="mt-2 text-[8pt] text-steel">{meta.join("  ·  ")}</p>}
        </div>
      )}
    </div>
  );
}

// Root-layout version: the brand strip only. The page's own heading follows
// right under it, so repeating the title here would just say it twice.
export function SitePrintMasthead() {
  return <PrintMasthead site />;
}

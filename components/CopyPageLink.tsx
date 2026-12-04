"use client";

import { useState } from "react";

// Copies the current page's address, for counselors sharing a page by
// email or pasting it into Naviance or Xello.
export function CopyPageLink({ label = "Copy link" }: { label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href.split("#")[0]);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            // Clipboard blocked: nothing to do, the address bar still works.
          }
        }}
        className="inline-flex items-center gap-2 rounded-sm border-2 border-white px-4 py-2 text-sm font-semibold text-white hover:bg-white hover:text-[#1B5E3B]"
      >
        {copied ? "Link copied" : label}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </>
  );
}

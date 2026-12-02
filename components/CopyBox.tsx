"use client";

import { useId, useState } from "react";

// A block of ready-to-paste text with a Copy button (the counselor page's
// message for families). Falls back to selecting the text if the browser
// blocks clipboard access.
export function CopyBox({ text, label }: { text: string; label: string }) {
  const id = useId();
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-lg border border-hairline bg-white p-4">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <textarea
        id={id}
        readOnly
        value={text}
        rows={Math.min(10, text.split("\n").length + 1)}
        className="mt-2 w-full resize-y rounded-sm border border-hairline bg-[#FBF7EE] p-3 text-sm leading-relaxed text-ink"
        onFocus={(e) => e.currentTarget.select()}
      />
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            (document.getElementById(id) as HTMLTextAreaElement | null)?.select();
          }
        }}
        className="mt-2 rounded-sm bg-navy px-4 py-2 text-sm font-bold text-paper hover:bg-ink"
      >
        {copied ? "Copied" : "Copy message"}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Message copied" : ""}
      </span>
    </div>
  );
}

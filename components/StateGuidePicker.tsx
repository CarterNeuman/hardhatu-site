"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { chooseState, useMyState } from "@/lib/my-state";

// A small "pick your state" control for the state field guides. Used on
// career, program and category pages and the /states index, now that all
// 50 guides are live and listing them all inline would bury the page.
//  - Pre-selects the state the visitor picked before (never the IP guess).
//  - Opening a guide saves that state as their pick, so the rest of the
//    site follows it (lib/my-state.ts).
// Navigates on submit (not on change), so a keyboard or screen-reader
// user can move through the list without being sent away mid-choice.

export type StatePickerOption = { slug: string; name: string; code: string; anchor?: string };

export function StateGuidePicker({
  options,
  label = "Choose your state",
  buttonLabel = "Open guide",
  tone = "light",
  source = "picker",
}: {
  options: StatePickerOption[];
  label?: string;
  buttonLabel?: string;
  // "dark" sits on the green field-guide panel; "light" on the paper background.
  tone?: "dark" | "light";
  // Where the pick happened, for the state_chosen analytics event.
  source?: string;
}) {
  const router = useRouter();
  const id = useId();
  const { chosen } = useMyState();
  const [value, setValue] = useState("");

  useEffect(() => {
    if (!chosen) return;
    const mine = options.find((o) => o.code === chosen);
    if (mine) setValue((v) => v || mine.slug);
  }, [chosen, options]);

  if (options.length === 0) return null;

  return (
    <form
      className="mt-2.5 flex flex-wrap items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const option = options.find((o) => o.slug === value);
        if (!option) return;
        chooseState(option.code, options.map((o) => o.code), source);
        router.push(`/states/${option.slug}${option.anchor ? `#${option.anchor}` : ""}`);
      }}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        name="state"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`min-w-[12rem] rounded-sm border-2 px-3 py-1.5 text-sm font-semibold text-ink ${
          tone === "dark" ? "border-white/80 bg-white" : "border-[#1B5E3B] bg-white"
        }`}
      >
        <option value="" disabled>
          {label}
        </option>
        {options.map((o) => (
          <option key={o.slug} value={o.slug}>
            {o.name}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={!value}
        className={`rounded-sm px-3 py-1.5 text-sm font-bold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${
          tone === "dark" ? "bg-[#F2C200] text-ink" : "bg-[#1B5E3B] text-white"
        }`}
      >
        {buttonLabel} &rarr;
      </button>
    </form>
  );
}

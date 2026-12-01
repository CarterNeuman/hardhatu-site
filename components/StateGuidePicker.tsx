"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";

// A small "pick your state" control for the state field guides. Used on
// career, program and category pages, the career quiz result and the
// /states index, now that all 50 guides are live and listing them all
// inline would bury the page. Navigates on submit (not on change), so a
// keyboard or screen-reader user can move through the list without being
// sent away mid-choice.

export type StatePickerOption = { slug: string; name: string; anchor?: string };

export function StateGuidePicker({
  options,
  label = "Choose your state",
  buttonLabel = "Open guide",
  tone = "light",
}: {
  options: StatePickerOption[];
  label?: string;
  buttonLabel?: string;
  // "dark" sits on the green field-guide panel; "light" on the paper background.
  tone?: "dark" | "light";
}) {
  const router = useRouter();
  const id = useId();
  if (options.length === 0) return null;

  return (
    <form
      className="mt-2.5 flex flex-wrap items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const select = e.currentTarget.elements.namedItem("state") as HTMLSelectElement | null;
        const slug = select?.value;
        if (!slug) return;
        const option = options.find((o) => o.slug === slug);
        router.push(`/states/${slug}${option?.anchor ? `#${option.anchor}` : ""}`);
      }}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        name="state"
        defaultValue=""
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
        className={`rounded-sm px-3 py-1.5 text-sm font-bold transition-opacity hover:opacity-90 ${
          tone === "dark" ? "bg-[#F2C200] text-ink" : "bg-[#1B5E3B] text-white"
        }`}
      >
        {buttonLabel} &rarr;
      </button>
    </form>
  );
}

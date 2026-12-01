"use client";

import { useEffect, useState } from "react";
import { CHOSEN_STATE_COOKIE, DETECTED_STATE_COOKIE, STATE_COOKIE_MAX_AGE } from "@/lib/state-cookies";
import { trackEvent } from "@/lib/analytics";

// The visitor's state, read in the browser so every page can stay static
// (reading cookies on the server would make each page render per request).
//
//  - chosen:   picked by the visitor (quiz results, any state picker,
//              College vs. Trades). Used everywhere: pre-selected pickers,
//              the quiz's trade-in-your-state link, the Action Plan's
//              location, the College vs. Trades table.
//  - detected: a guess from Vercel's IP location headers (proxy.ts). Only
//              ever used to suggest the state's field guide (Explore menu,
//              /states), never to fill in anything else.
// The chosen state always wins.

export type MyState = { chosen?: string; detected?: string };

const EVENT = "bgu-state-change";

function readCookie(name: string): string | undefined {
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([A-Za-z]{2})(?:;|$)`));
  return m ? m[1].toUpperCase() : undefined;
}

export function readMyState(): MyState {
  if (typeof document === "undefined") return {};
  return { chosen: readCookie(CHOSEN_STATE_COOKIE), detected: readCookie(DETECTED_STATE_COOKIE) };
}

// Empty on the server and the first client render (so markup matches),
// then filled in after mount and kept in sync when any picker changes it.
export function useMyState(): MyState {
  const [state, setState] = useState<MyState>({});
  useEffect(() => {
    const update = () => setState(readMyState());
    update();
    window.addEventListener(EVENT, update);
    return () => window.removeEventListener(EVENT, update);
  }, []);
  return state;
}

// Save the visitor's own pick. `validCodes` is the list of published guide
// codes the caller knows about, so junk or a non-guide code is never stored.
export function chooseState(code: string, validCodes: string[], source: string) {
  const upper = code.toUpperCase();
  if (!validCodes.includes(upper)) return;
  const previous = readMyState();
  if (previous.chosen === upper) return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CHOSEN_STATE_COOKIE}=${upper}; Max-Age=${STATE_COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(EVENT));

  // How good is the IP guess for our visitors? Count picks against it.
  // Routed through the shared trackEvent (lib/analytics.ts) rather than
  // calling gtag directly, so this also lands in our own database --
  // GA4 alone would lose this after its 2-month retention window, and
  // "how accurate was the guess" is exactly the kind of number worth
  // keeping past that.
  trackEvent("state_chosen", {
    state: upper,
    source,
    guess: previous.detected ?? "none",
    matched_guess: previous.detected === upper,
    changed_from: previous.chosen ?? "none",
  });
}

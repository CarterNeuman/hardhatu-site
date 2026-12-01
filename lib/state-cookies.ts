// Cookie names and lifetime for state personalization. Read in the browser
// by lib/my-state.ts (so pages stay static), written by:
//  - proxy.ts: bgu_state_detected, a soft guess from Vercel's IP location
//    headers. Only ever used to suggest the state's field guide.
//  - lib/my-state.ts chooseState(): bgu_state_chosen, the state the visitor
//    picked (quiz results, any state picker, College vs. Trades). Used
//    across the site, and always wins over the guess.
//
// proxy.ts (edge runtime) imports only this file, never lib/state-guides.ts,
// so the per-request edge function stays tiny.

export const DETECTED_STATE_COOKIE = "bgu_state_detected";
export const CHOSEN_STATE_COOKIE = "bgu_state_chosen";
export const STATE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

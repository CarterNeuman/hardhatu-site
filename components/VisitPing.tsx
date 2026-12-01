"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { syncStateWithAccount } from "@/lib/my-state";

// Also lines up the chosen state between this browser and the account
// (lib/my-state.ts syncStateWithAccount).
//
// Once a signed-in visitor's page loads, tells the server "this account
// visited today" (POST /api/visit -> accountVisits in lib/db/schema.ts),
// so the analytics dashboard can count how many people come back. Only
// the date is recorded, never the page. A localStorage note keeps it to
// one request per day per browser; if storage is unavailable it just
// pings once per page load, which the server ignores after the first.
const STORAGE_KEY = "bgu_visit_day";

export function VisitPing() {
  const { isLoaded, isSignedIn, user } = useUser();

  // Carry the account's chosen state to this browser (or this browser's
  // pick up to the account), once per browser session.
  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) return;
    const key = `bgu_state_synced:${user.id}`;
    try {
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, "1");
    } catch {
      // Storage blocked: sync anyway.
    }
    syncStateWithAccount();
  }, [isLoaded, isSignedIn, user]);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) return;
    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local
    const marker = `${user.id}:${today}`;
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === marker) return;
    } catch {
      // Storage blocked: fall through and ping anyway.
    }
    const sent =
      typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function"
        ? navigator.sendBeacon("/api/visit")
        : false;
    if (!sent) {
      fetch("/api/visit", { method: "POST", keepalive: true }).catch(() => {});
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, marker);
    } catch {
      // Ignore.
    }
  }, [isLoaded, isSignedIn, user]);

  return null;
}

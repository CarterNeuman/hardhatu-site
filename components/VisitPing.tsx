"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";

// Once a signed-in visitor's page loads, tells the server "this account
// visited today" (POST /api/visit -> accountVisits in lib/db/schema.ts),
// so the analytics dashboard can count how many people come back. Only
// the date is recorded, never the page. A localStorage note keeps it to
// one request per day per browser; if storage is unavailable it just
// pings once per page load, which the server ignores after the first.
const STORAGE_KEY = "bgu_visit_day";

export function VisitPing() {
  const { isLoaded, isSignedIn, user } = useUser();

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

"use client";

import { useEffect } from "react";

// Opens the <details> block whose id matches the URL's #hash, so a link to
// /counselors/faq#accounts lands on that answer already expanded.
export function OpenDetailsFromHash() {
  useEffect(() => {
    function open() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: "start" });
      }
    }
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}

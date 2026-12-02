import fs from "fs";
import path from "path";
import { STATE_GUIDES, HIDDEN_STATE_GUIDES } from "@/lib/state-guides";
import { LOCAL_BRANCHES } from "@/lib/states/local-branches";

// Build-time guard: every state-guide training entry that links to a
// national program page (programSlug, after lib/program-slugs.ts resolves
// it) must point at a real file in content/programs. Called at module load
// by the pages that render those links, so `next build` fails with a clear
// list instead of shipping "How this kind of program works" links that
// 404. (In Dec 2026 about 70 entries were found pointing at misspelled
// slugs; this keeps it from happening again.)
let checked = false;

export function assertProgramLinks(): void {
  if (checked) return;
  const dir = path.join(process.cwd(), "content", "programs");
  const pages = new Set(fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, "")));
  const bad: string[] = [];
  for (const g of [...STATE_GUIDES, ...HIDDEN_STATE_GUIDES]) {
    for (const t of g.trades) {
      for (const o of t.training) {
        if (o.programSlug && !pages.has(o.programSlug)) bad.push(`${g.code} / ${t.slug} / "${o.name}" -> ${o.programSlug}`);
      }
    }
  }
  // The named-locals data (lib/states/local-branches.ts) must point at real
  // program pages and real state codes, with absolute links.
  const codes = new Set([...STATE_GUIDES, ...HIDDEN_STATE_GUIDES].map((g) => g.code));
  for (const [slug, byState] of Object.entries(LOCAL_BRANCHES)) {
    if (!pages.has(slug)) bad.push(`local-branches: program "${slug}" has no page`);
    for (const [code, list] of Object.entries(byState)) {
      if (!codes.has(code)) bad.push(`local-branches: ${slug} / unknown state "${code}"`);
      for (const b of list) if (!/^https?:\/\/[^\s]+$/.test(b.url)) bad.push(`local-branches: ${slug} / ${code} / "${b.name}" has a bad url "${b.url}"`);
    }
  }
  if (bad.length > 0) {
    throw new Error(
      `Program links are broken (${bad.length}):\n  ${bad.join("\n  ")}\n` +
        `Fix: correct the programSlug in the state file, add an alias in lib/program-slugs.ts, or add the page in content/programs.`
    );
  }
  checked = true;
}

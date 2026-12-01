import { readFileSync } from "fs";
import { defineConfig } from "drizzle-kit";

// Config for the drizzle-kit CLI (`npx drizzle-kit studio`, `npx drizzle-kit
// push`, etc.) -- not imported by the app itself, only used when you run
// one of those commands locally. Next.js loads .env.local automatically,
// but the drizzle-kit CLI doesn't, so we read DATABASE_URL out of it here.
function loadDatabaseUrl(): string {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  try {
    const contents = readFileSync(".env.local", "utf8");
    for (const line of contents.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      if (key !== "DATABASE_URL") continue;
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      return value;
    }
  } catch {
    // .env.local missing or unreadable -- fall through to the error below.
  }

  throw new Error(
    "DATABASE_URL not found. Set it in the environment or in .env.local at the project root."
  );
}

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: loadDatabaseUrl(),
  },
});

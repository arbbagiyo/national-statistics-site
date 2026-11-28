// Entry point for the "Archipelago in Numbers" entry.
//
// The site itself is the app/ folder next to this file: plain HTML, CSS and
// ES modules, no build step, and nothing in it loads over the network.
// Running this file hands the entry in — it mirrors app/ and screenshots/
// into the output directory and writes dossier.json there, the machine-
// readable summary (screenshots, first-load files and bytes, source listing)
// that the judge reads. The dossier is produced by the vendored make.fun
// helper in vendor/makefun-frontend.ts, which must stay untouched so the
// scorer's own copy produces byte-identical output.
//
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// To look at the site itself: node serve.ts, then open the printed address.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Mirror the site and its screenshots into the output directory.
mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });

const shotsOut = join(outDir, "screenshots");
mkdirSync(shotsOut, { recursive: true });
const shotsIn = join(root, "screenshots");
if (existsSync(shotsIn)) {
  cpSync(shotsIn, shotsOut, { recursive: true });
}

// The caps below mirror the scorer's own limits: at most 4 screenshots of
// 256 KiB each, at most 993 entries and 16 MiB under app/, and 160 KiB of
// dossier text. Passing them here means a local run refuses exactly what
// the scorer would refuse.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`Wrote ${join(outDir, "dossier.json")} (${dossier.length} bytes)`);

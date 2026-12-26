// Aurelia Vale — entrypoint for the make.fun "best open world game" bounty.
// Node 22, standard library only. Copies game/ and screenshots/ beside this
// file into the output directory and writes dossier.json through the vendored
// make.fun library (vendor/makefun-game.ts, copied unchanged from the kit),
// exactly as the kit starter does. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync }
  from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps }
  from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const SCREENSHOTS: string[] = [
  "screenshots/01-emberwick-village.jpg",
  "screenshots/02-crownpeak-castle.jpg",
  "screenshots/03-tidewatch-night.jpg",
  "screenshots/04-vale-map.jpg",
];
for (const rel of ["game/index.html", "README.md", "LICENSE", ...SCREENSHOTS]) {
  const abs = join(root, rel);
  if (!existsSync(abs) || statSync(abs).size === 0) {
    throw new Error(`missing or empty entry file: ${rel}`);
  }
}
const html: string = readFileSync(join(root, "game/index.html"), "utf8");
if (/https?:\/\//.test(html)) {
  throw new Error("game/index.html must play offline: external URL found");
}
if (!html.includes("AURELIA VALE")) {
  throw new Error("game/index.html does not look like Aurelia Vale");
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

// The scorer's caps: at most 4 screenshots of at most 256 KiB each, at most
// 993 files / 48 MiB under game/, paths under game/ at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}
if (process.exitCode !== 1) {
  console.log(`Aurelia Vale: game + ${SCREENSHOTS.length} screenshots + dossier.json -> ${out}`);
}

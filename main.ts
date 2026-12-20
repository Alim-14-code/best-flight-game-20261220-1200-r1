// CALDERA WATCH — make.fun entry hand-in program (Node 22, standard library only).
//
// The game is this directory's game/ folder: one self-contained static page
// (game/index.html, canvas 2D with a hand-rolled 3D projection, no library and
// no network request) that a desktop browser loads offline. This program copies
// game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored make.fun
// library in vendor/makefun-game.ts (copied unchanged from the competition kit).
//
// Revision 2: a preflight pass runs before anything is copied — it verifies
// game/index.html exists, counts the screenshots and checks each one against
// the 256 KiB cap, and prints a one-line inventory, so a local run fails fast
// with a readable reason instead of only surfacing inside buildDossier.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally by opening game/index.html in a browser (add ?shot=1..4 for the
// four staged screenshot scenes: dawn cover, cockpit final, ash front, night).

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB, plus the
// game-tree limits (file count, total bytes, path length) and the dossier text cap.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// ---- preflight: fail fast with a readable reason before copying anything ----
const problems: string[] = [];
const indexHtml = join(here, 'game', 'index.html');
if (!existsSync(indexHtml)) problems.push('game/index.html is missing');
const shotDir = join(here, 'screenshots');
const shots = existsSync(shotDir)
  ? readdirSync(shotDir).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort()
  : [];
if (shots.length === 0) problems.push('screenshots/ holds no PNG/JPEG');
if (shots.length > caps.screenshots.max) {
  problems.push(`screenshots/ holds ${shots.length} images, cap is ${caps.screenshots.max}`);
}
for (const shot of shots) {
  const bytes = statSync(join(shotDir, shot)).size;
  if (bytes > caps.screenshots.max_bytes) {
    problems.push(`screenshots/${shot} is ${bytes} bytes, cap is ${caps.screenshots.max_bytes}`);
  }
}
if (problems.length > 0) {
  for (const problem of problems) console.error(`preflight: ${problem}`);
  process.exit(1);
}
const gameBytes = existsSync(indexHtml) ? statSync(indexHtml).size : 0;
console.log(
  `CALDERA WATCH preflight: game/index.html ${gameBytes} bytes, ` +
    `${shots.length} screenshots (${shots.join(', ')}), all within caps.`,
);

// ---- hand-in: copy game + screenshots, write the dossier ----
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`CALDERA WATCH: game + screenshots copied to ${out}, dossier.json ${dossier.length} bytes.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}

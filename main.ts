import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DossierError, buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

/**
 * Copy plain files and directories recursively without following symlinks and
 * skipping hidden junk files. Works cleanly when REPO_ROOT is mounted read-only.
 */
function copyPlainTree(srcDir: string, destDir: string): void {
  if (resolve(srcDir) === resolve(destDir)) {
    throw new Error(`Refusing to copy directory onto itself: ${srcDir}`);
  }
  if (existsSync(destDir)) {
    rmSync(destDir, { recursive: true, force: true });
  }
  mkdirSync(destDir, { recursive: true });
  if (!existsSync(srcDir)) return;

  for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const from = join(srcDir, entry.name);
    const to = join(destDir, entry.name);
    const stat = lstatSync(from);
    if (stat.isDirectory()) {
      copyPlainTree(from, to);
    } else if (stat.isFile()) {
      copyFileSync(from, to);
    } else {
      throw new Error(`Refusing non-regular file in entry tree: ${from}`);
    }
  }
}

function main(): void {
  if (OUTPUT_DIR === REPO_ROOT) {
    throw new Error('MAKEFUN_OUTPUT_DIR must not point to the repository root itself.');
  }

  const gameSrc = join(REPO_ROOT, 'game');
  const screenshotsSrc = join(REPO_ROOT, 'screenshots');
  if (!existsSync(join(gameSrc, 'index.html'))) {
    throw new Error(`Missing required game entrypoint: ${join(gameSrc, 'index.html')}`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyPlainTree(gameSrc, join(OUTPUT_DIR, 'game'));
  copyPlainTree(screenshotsSrc, join(OUTPUT_DIR, 'screenshots'));

  const dossierBytes = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossierBytes);

  console.log(`Packaged Ember Duel to ${OUTPUT_DIR} (dossier.json: ${dossierBytes.length} bytes)`);
}

try {
  main();
} catch (err) {
  if (err instanceof DossierError) {
    const limitNote = err.limit ? ` [limit: ${err.limit}]` : '';
    console.error(`Dossier validation failed${limitNote}: ${err.message}`);
  } else {
    console.error(err instanceof Error ? err.message : String(err));
  }
  process.exit(1);
}

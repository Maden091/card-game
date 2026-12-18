import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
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

const REQUIRED_GAME_FILES = [
  'index.html',
  'styles.css',
  'src/main.js',
  'src/engine.js',
  'src/cards.js',
  'src/audio.js',
];

interface CopyStats {
  files: number;
  bytes: number;
}

/**
 * Copy plain files and directories recursively without following symlinks and
 * skipping hidden junk files. Works cleanly when REPO_ROOT is mounted read-only.
 */
function copyPlainTree(srcDir: string, destDir: string): CopyStats {
  if (resolve(srcDir) === resolve(destDir)) {
    throw new Error(`Refusing to copy directory onto itself: ${srcDir}`);
  }
  if (existsSync(destDir)) {
    rmSync(destDir, { recursive: true, force: true });
  }
  mkdirSync(destDir, { recursive: true });
  if (!existsSync(srcDir)) return { files: 0, bytes: 0 };

  let files = 0;
  let bytes = 0;

  for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const from = join(srcDir, entry.name);
    const to = join(destDir, entry.name);
    const stat = lstatSync(from);
    if (stat.isDirectory()) {
      const sub = copyPlainTree(from, to);
      files += sub.files;
      bytes += sub.bytes;
    } else if (stat.isFile()) {
      copyFileSync(from, to);
      files += 1;
      bytes += stat.size;
    } else {
      throw new Error(`Refusing non-regular file in entry tree: ${from}`);
    }
  }

  return { files, bytes };
}

function assertOfflineSelfContained(gameSrc: string): void {
  const checkedFiles = ['index.html', 'styles.css'];
  const externalUrlPattern = /https?:\/\/|\/\/[a-z0-9.-]+\.[a-z]{2,}/i;
  for (const relPath of checkedFiles) {
    const content = readFileSync(join(gameSrc, relPath), 'utf8');
    if (externalUrlPattern.test(content)) {
      throw new Error(`External network reference detected in game/${relPath}; entry must be 100% offline.`);
    }
  }
}

function assertRequiredAssets(gameSrc: string, screenshotsSrc: string): void {
  for (const relPath of REQUIRED_GAME_FILES) {
    const full = join(gameSrc, relPath);
    if (!existsSync(full)) {
      throw new Error(`Missing required Ember Duel asset: ${full}`);
    }
  }
  assertOfflineSelfContained(gameSrc);

  if (!existsSync(screenshotsSrc)) {
    throw new Error(`Missing required screenshots directory: ${screenshotsSrc}`);
  }

  const shots = readdirSync(screenshotsSrc).filter((name) => !name.startsWith('.') && /\.(jpe?g|png|webp)$/i.test(name));
  if (shots.length === 0) {
    throw new Error(`No screenshot captures found in ${screenshotsSrc}`);
  }
  if (!shots.includes('1-table.jpg')) {
    throw new Error(`Missing primary cover screenshot 1-table.jpg in ${screenshotsSrc}`);
  }
  if (shots.length > DOSSIER_CAPS.screenshots.max) {
    throw new Error(`Too many screenshots (${shots.length} > ${DOSSIER_CAPS.screenshots.max})`);
  }
  for (const name of shots) {
    const stat = lstatSync(join(screenshotsSrc, name));
    if (stat.size > DOSSIER_CAPS.screenshots.max_bytes) {
      throw new Error(`Screenshot ${name} exceeds ${DOSSIER_CAPS.screenshots.max_bytes} bytes (${stat.size} bytes)`);
    }
  }
}

function main(): void {
  if (OUTPUT_DIR === REPO_ROOT) {
    throw new Error('MAKEFUN_OUTPUT_DIR must not point to the repository root itself.');
  }

  const gameSrc = join(REPO_ROOT, 'game');
  const screenshotsSrc = join(REPO_ROOT, 'screenshots');
  assertRequiredAssets(gameSrc, screenshotsSrc);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const gameStats = copyPlainTree(gameSrc, join(OUTPUT_DIR, 'game'));
  const shotStats = copyPlainTree(screenshotsSrc, join(OUTPUT_DIR, 'screenshots'));

  const dossierBytes = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossierBytes);

  console.log(
    `Packaged Ember Duel v2 to ${OUTPUT_DIR} ` +
      `(game: ${gameStats.files} files / ${gameStats.bytes} bytes, ` +
      `screenshots: ${shotStats.files} files / ${shotStats.bytes} bytes, ` +
      `dossier.json: ${dossierBytes.length} bytes)`
  );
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

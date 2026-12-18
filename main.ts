import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DossierError, buildDossier } from './vendor/makefun-game.ts';

const ENTRY_ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_ROOT = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

const CORE_FILES = [
  'index.html',
  'styles.css',
  'src/main.js',
  'src/engine.js',
  'src/cards.js',
  'src/audio.js',
];

const REQUIRED_SCREENSHOTS = ['1-table.jpg', '2-title.jpg', '3-victory.jpg'];

interface TreeSummary {
  fileCount: number;
  byteCount: number;
}

function mirrorPlainDirectory(srcDir: string, dstDir: string): TreeSummary {
  if (resolve(srcDir) === resolve(dstDir)) {
    throw new Error(`Destination collides with source directory: ${srcDir}`);
  }
  if (existsSync(dstDir)) {
    rmSync(dstDir, { recursive: true, force: true });
  }
  mkdirSync(dstDir, { recursive: true });

  let fileCount = 0;
  let byteCount = 0;

  for (const item of readdirSync(srcDir, { withFileTypes: true })) {
    if (item.name.startsWith('.')) continue;
    const srcPath = join(srcDir, item.name);
    const dstPath = join(dstDir, item.name);
    const info = lstatSync(srcPath);

    if (info.isDirectory()) {
      const child = mirrorPlainDirectory(srcPath, dstPath);
      fileCount += child.fileCount;
      byteCount += child.byteCount;
    } else if (info.isFile()) {
      copyFileSync(srcPath, dstPath);
      fileCount += 1;
      byteCount += info.size;
    } else {
      throw new Error(`Non-regular filesystem entry refused: ${srcPath}`);
    }
  }

  return { fileCount, byteCount };
}

function verifyOfflineBundle(gameDir: string): void {
  const networkRef = /https?:\/\/|\/\/[a-z0-9.-]+\.[a-z]{2,}/i;
  for (const rel of CORE_FILES) {
    const body = readFileSync(join(gameDir, rel), 'utf8');
    if (networkRef.test(body)) {
      throw new Error(`External URL found in game/${rel}; Ember Duel must run 100% offline.`);
    }
  }
}

function verifyModuleWiring(gameDir: string): void {
  const srcDir = join(gameDir, 'src');
  const exportMap = new Map<string, Set<string>>();

  for (const rel of CORE_FILES.filter((f) => f.endsWith('.js'))) {
    const filePath = join(gameDir, rel);
    const body = readFileSync(filePath, 'utf8');
    const exports = new Set<string>();
    const exportRe = /export\s+(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g;
    let m: RegExpExecArray | null;
    while ((m = exportRe.exec(body)) !== null) {
      exports.add(m[1]);
    }
    exportMap.set(resolve(filePath), exports);
  }

  const importRe = /import\s*\{([^}]+)\}\s*from\s*['"](\.[^'"]+)['"]/g;
  for (const rel of CORE_FILES.filter((f) => f.endsWith('.js'))) {
    const filePath = join(gameDir, rel);
    const body = readFileSync(filePath, 'utf8');
    let m: RegExpExecArray | null;
    while ((m = importRe.exec(body)) !== null) {
      const targetPath = resolve(dirname(filePath), m[2]);
      if (!targetPath.startsWith(resolve(srcDir)) || !existsSync(targetPath)) {
        throw new Error(`Unresolved ES module import "${m[2]}" in game/${rel}`);
      }
      const targetExports = exportMap.get(targetPath);
      const names = m[1]
        .split(',')
        .map((part) => part.trim().split(/\s+as\s+/)[0]?.trim())
        .filter(Boolean);
      for (const name of names) {
        if (!targetExports || !targetExports.has(name)) {
          throw new Error(`Broken ES import "${name}" from "${m[2]}" in game/${rel}`);
        }
      }
    }
  }
}

function assertOutputOutsideEntry(outRoot: string, entryRoot: string): void {
  const rel = relative(entryRoot, outRoot);
  if (rel === '' || (!rel.startsWith('..') && rel !== '..')) {
    throw new Error(`MAKEFUN_OUTPUT_DIR (${outRoot}) cannot live inside the repository root (${entryRoot}).`);
  }
}

function assertValidJpeg(filePath: string): void {
  const buf = readFileSync(filePath);
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
    throw new Error(`Screenshot is not a valid JPEG file: ${filePath}`);
  }
}

function validateEntryTree(gameDir: string, shotsDir: string): void {
  for (const rel of CORE_FILES) {
    const abs = join(gameDir, rel);
    if (!existsSync(abs)) {
      throw new Error(`Missing required game asset: ${abs}`);
    }
  }
  verifyOfflineBundle(gameDir);
  verifyModuleWiring(gameDir);

  if (!existsSync(shotsDir)) {
    throw new Error(`Missing screenshots directory: ${shotsDir}`);
  }
  const images = readdirSync(shotsDir)
    .filter((f) => !f.startsWith('.') && /\.(jpe?g|png)$/i.test(f))
    .sort();

  for (const required of REQUIRED_SCREENSHOTS) {
    if (!images.includes(required)) {
      throw new Error(`Required screenshot ${required} is missing from ${shotsDir}`);
    }
  }
  if (images.length > CAPS.screenshots.max) {
    throw new Error(`Screenshot count (${images.length}) exceeds cap (${CAPS.screenshots.max})`);
  }
  for (const img of images) {
    const full = join(shotsDir, img);
    const sz = lstatSync(full).size;
    if (sz > CAPS.screenshots.max_bytes) {
      throw new Error(`Screenshot ${img} is ${sz} bytes (cap: ${CAPS.screenshots.max_bytes})`);
    }
    if (/\.jpe?g$/i.test(img)) {
      assertValidJpeg(full);
    }
  }
}

function run(): void {
  assertOutputOutsideEntry(OUT_ROOT, ENTRY_ROOT);

  const gameDir = join(ENTRY_ROOT, 'game');
  const shotsDir = join(ENTRY_ROOT, 'screenshots');
  validateEntryTree(gameDir, shotsDir);

  mkdirSync(OUT_ROOT, { recursive: true });
  const gameInfo = mirrorPlainDirectory(gameDir, join(OUT_ROOT, 'game'));
  const shotInfo = mirrorPlainDirectory(shotsDir, join(OUT_ROOT, 'screenshots'));

  const dossier = buildDossier(OUT_ROOT, CAPS);
  writeFileSync(join(OUT_ROOT, 'dossier.json'), dossier);

  console.log(
    `Packaged Ember Duel v4 -> ${OUT_ROOT} ` +
      `(game: ${gameInfo.fileCount} files / ${gameInfo.byteCount} B, ` +
      `screenshots: ${shotInfo.fileCount} files / ${shotInfo.byteCount} B, ` +
      `dossier: ${dossier.length} B)`
  );
}

try {
  run();
} catch (error) {
  if (error instanceof DossierError) {
    const tag = error.limit ? ` [${error.limit}]` : '';
    console.error(`Dossier error${tag}: ${error.message}`);
  } else {
    console.error(error instanceof Error ? error.message : String(error));
  }
  process.exit(1);
}

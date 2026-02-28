import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const docsSiteRoot = path.resolve(__dirname, '..');
const monorepoRoot = path.resolve(docsSiteRoot, '..');

const allowlistPath = path.resolve(__dirname, 'asset-allowlist.json');
const destRoot = path.resolve(docsSiteRoot, 'static', 'img', 'screenshots');

const DISALLOWED_FILENAME = /(charter|captain|booking|digital[-\s]?frames?)/i;
const ALLOWED_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, {recursive: true});

  // Best-effort: make all directories under destRoot world-readable so they can be served
  // by whatever user the web server runs as (umask can otherwise produce 0700 dirs).
  const resolvedDestRoot = path.resolve(destRoot);
  const resolvedDir = path.resolve(dirPath);
  const isUnderDestRoot =
    resolvedDir === resolvedDestRoot ||
    resolvedDir.startsWith(resolvedDestRoot + path.sep);

  const dirsToChmod = [];
  if (isUnderDestRoot) {
    dirsToChmod.push(resolvedDestRoot);
    const rel = path.relative(resolvedDestRoot, resolvedDir);
    if (rel) {
      let cursor = resolvedDestRoot;
      for (const part of rel.split(path.sep)) {
        cursor = path.join(cursor, part);
        dirsToChmod.push(cursor);
      }
    }
  } else {
    dirsToChmod.push(resolvedDir);
  }

  for (const d of dirsToChmod) {
    try {
      await fs.chmod(d, 0o755);
    } catch {
      // Best effort (permissions can vary by platform/filesystem).
    }
  }
}

async function ensureReadableFile(filePath) {
  try {
    await fs.chmod(filePath, 0o644);
  } catch {
    // Best effort (permissions can vary by platform/filesystem).
  }
}

async function main() {
  const marketingAssetsRoot = path.resolve(monorepoRoot, 'marketing-assets');
  if (!(await exists(marketingAssetsRoot))) {
    console.warn(
      `⚠️  ${marketingAssetsRoot} not found; skipping asset sync (using existing static assets if present).`,
    );
    return;
  }

  const raw = await fs.readFile(allowlistPath, 'utf8');
  const allowlist = JSON.parse(raw);

  if (!Array.isArray(allowlist) || allowlist.some((v) => typeof v !== 'string')) {
    throw new Error('asset-allowlist.json must be a JSON array of strings');
  }

  await fs.rm(destRoot, {recursive: true, force: true});
  await ensureDir(destRoot);

  let copied = 0;

  for (const rel of allowlist) {
    if (!rel.startsWith('marketing-assets/')) {
      throw new Error(
        `Allowlist entry must start with \"marketing-assets/\": ${rel}`,
      );
    }

    if (DISALLOWED_FILENAME.test(rel)) {
      throw new Error(`Disallowed asset name in allowlist: ${rel}`);
    }

    const ext = path.extname(rel).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      throw new Error(`Unsupported asset extension (${ext}) for: ${rel}`);
    }

    const src = path.resolve(monorepoRoot, rel);
    if (!(await exists(src))) {
      throw new Error(`Missing allowlisted asset: ${src}`);
    }

    let destRel = rel.slice('marketing-assets/'.length);
    if (destRel.startsWith('screenshots/')) {
      destRel = destRel.slice('screenshots/'.length);
    }
    const dest = path.resolve(destRoot, destRel);
    await ensureDir(path.dirname(dest));
    await fs.copyFile(src, dest);
    await ensureReadableFile(dest);
    copied += 1;
  }

  console.log(`✅ Synced ${copied} screenshot asset(s) to ${destRoot}`);
}

main().catch((err) => {
  console.error('❌ Asset sync failed');
  console.error(err?.stack ?? String(err));
  process.exitCode = 1;
});

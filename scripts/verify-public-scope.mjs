import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const docsSiteRoot = path.resolve(__dirname, '..');
const scanRoots = [
  path.resolve(docsSiteRoot, 'docs'),
  path.resolve(docsSiteRoot, 'blog'),
];

const DISALLOWED = [
  {re: /\u2014/, label: 'em dash'},
  {re: /\bcharter\b/i, label: 'charter'},
  {re: /\bcaptain\b/i, label: 'captain'},
  {re: /\bbooking\b/i, label: 'booking'},
  {re: /\bdigital\s+frames?\b/i, label: 'digital frames'},
  {re: /\/api\/frames?\b/i, label: 'frames API route'},
  {re: /\b(flag\s*key|feature[-_\s]?flag\s*key)\b/i, label: 'feature flag key'},
  {re: /\blaunchdarkly\b/i, label: 'LaunchDarkly'},
];

async function* walk(dir) {
  const entries = await fs.readdir(dir, {withFileTypes: true});
  for (const entry of entries) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

function isMarkdown(filePath) {
  return filePath.endsWith('.md') || filePath.endsWith('.mdx');
}

async function main() {
  /** @type {{file:string,line:number,label:string,text:string}[]} */
  const hits = [];

  for (const root of scanRoots) {
    try {
      await fs.access(root);
    } catch {
      continue;
    }

    for await (const filePath of walk(root)) {
      if (!isMarkdown(filePath)) continue;

      const rel = path.relative(docsSiteRoot, filePath);
      const content = await fs.readFile(filePath, 'utf8');
      const lines = content.split(/\r?\n/);

      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        for (const {re, label} of DISALLOWED) {
          if (re.test(line)) {
            hits.push({file: rel, line: i + 1, label, text: line.trim()});
          }
        }
      }
    }
  }

  if (hits.length > 0) {
    console.error('❌ Public-scope verification failed. Disallowed content found:');
    for (const hit of hits) {
      console.error(`- ${hit.file}:${hit.line} (${hit.label}) ${hit.text}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log('✅ Public-scope verification passed (no disallowed terms found).');
}

main().catch((err) => {
  console.error('❌ Public-scope verification failed');
  console.error(err?.stack ?? String(err));
  process.exitCode = 1;
});

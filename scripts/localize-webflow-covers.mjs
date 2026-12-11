/**
 * Copy cover images that still load from Webflow's CDN into the repo.
 *
 *   pnpm localize:covers            download and rewrite
 *   pnpm localize:covers --dry-run  list what would change
 *
 * For each post or research log whose frontmatter `image:` is on a
 * Webflow host, it downloads the file to public/blog/<slug>/<name> and
 * points `image:` at /blog/<slug>/<name>. Only that URL changes in the
 * file; the rest of the frontmatter is left as written.
 *
 * Later, `pnpm upload:images --local-only` moves these local files to R2
 * and rewrites the references again.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIRS = ['content', 'research'];
const WEBFLOW = /^https:\/\/(uploads-ssl\.webflow\.com|cdn\.prod\.website-files\.com|assets-global\.website-files\.com)\//;
const dryRun = process.argv.includes('--dry-run');

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return m ? m[1] : '';
}

function coverUrl(fm) {
  // image: https://…   or   image: >-\n  https://…
  const m = fm.match(/^image:\s*(?:>-?\s*\r?\n\s+)?['"]?(\S+?)['"]?\s*$/m);
  return m?.[1];
}

function fileName(url) {
  const last = decodeURIComponent(new URL(url).pathname.split('/').pop() ?? 'cover');
  return (
    last
      .replace(/^[0-9a-f]{24}_/, '') // Webflow's asset id prefix
      .replace(/[^A-Za-z0-9._-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase() || 'cover.png'
  );
}

let changed = 0;
let failed = 0;
for (const dir of DIRS) {
  for (const name of readdirSync(join(ROOT, dir)).filter((n) => /\.mdx?$/.test(n))) {
    const file = join(ROOT, dir, name);
    const text = readFileSync(file, 'utf8');
    const fm = frontmatter(text);
    const url = coverUrl(fm);
    if (!url || !WEBFLOW.test(url)) continue;
    const slug = fm.match(/^slug:\s*['"]?([^'"\r\n]+)/m)?.[1].trim() ?? name.replace(/\.mdx?$/, '');
    const local = `/blog/${slug}/${fileName(url)}`;
    console.log(`${dir}/${name}\n  ${url}\n  -> public${local}`);
    if (dryRun) continue;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const out = join(ROOT, 'public', local);
      mkdirSync(join(out, '..'), { recursive: true });
      writeFileSync(out, Buffer.from(await res.arrayBuffer()));
      writeFileSync(file, text.replace(url, local));
      changed++;
    } catch (err) {
      console.error(`  failed: ${err.message}`);
      failed++;
    }
  }
}

console.log(dryRun ? '\nDry run: nothing written.' : `\n${changed} cover image(s) copied, ${failed} failed.`);
if (!dryRun && existsSync(join(ROOT, 'content'))) {
  const left = DIRS.flatMap((d) =>
    readdirSync(join(ROOT, d))
      .filter((n) => /\.mdx?$/.test(n))
      .filter((n) => /https:\/\/(uploads-ssl\.webflow\.com|[a-z-]+\.website-files\.com)\//.test(readFileSync(join(ROOT, d, n), 'utf8'))),
  );
  if (left.length) console.log(`Webflow URLs still in: ${left.join(', ')}`);
}
if (failed) process.exitCode = 1;

/**
 * Page structure on the built site. Run after `pnpm build`; skipped when
 * there is no dist/ yet.
 *
 * Internal links must point at the trailing-slash URL that nginx serves
 * with a 200, so crawlers never walk a 301. Each page has one H1, and a
 * page whose JSON-LD lists FAQs shows them on the page too.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const HOST = 'https://www.mercity.ai';
const built = existsSync(join(DIST, 'index.html'));

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return name.endsWith('.html') ? [p] : [];
  });
}

// Pages, not the iframe embeds under /blog/ (they are files, not routes).
// Astro's redirect stubs (meta refresh) are not pages either.
const pages = built
  ? htmlFiles(DIST)
      .filter((f) => f.endsWith('index.html') || f.endsWith('404.html'))
      .filter((f) => !/http-equiv="refresh"/.test(readFileSync(f, 'utf8')))
  : [];

test('internal links end in a slash', { skip: !built && 'run pnpm build first' }, () => {
  const bad = [];
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      let url = href.startsWith(HOST) ? href.slice(HOST.length) || '/' : href;
      if (!url.startsWith('/') || url.startsWith('//')) continue;
      const path = url.split(/[?#]/)[0];
      if (!path || /\.[a-z0-9]+$/i.test(path)) continue;
      if (!path.endsWith('/')) bad.push(`${relative(DIST, file)}: ${href}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('every page has exactly one h1', { skip: !built && 'run pnpm build first' }, () => {
  const bad = [];
  for (const file of pages) {
    const count = (readFileSync(file, 'utf8').match(/<h1[\s>]/g) ?? []).length;
    if (count !== 1) bad.push(`${relative(DIST, file)}: ${count}`);
  }
  assert.deepEqual(bad, []);
});

test('FAQs in the JSON-LD are shown on the page', { skip: !built && 'run pnpm build first' }, () => {
  const bad = [];
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!ld) continue;
    const graph = JSON.parse(ld[1])['@graph'] ?? [];
    const faq = graph.find((n) => n['@type'] === 'FAQPage');
    if (!faq) continue;
    const shown = (html.match(/data-faq/g) ?? []).length;
    if (shown < faq.mainEntity.length) bad.push(`${relative(DIST, file)}: ${shown} of ${faq.mainEntity.length}`);
  }
  assert.deepEqual(bad, []);
});

test('every section heading can be linked to', { skip: !built && 'run pnpm build first' }, () => {
  const bad = [];
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const main = html.slice(html.indexOf('<main'), html.lastIndexOf('</main>'));
    const ids = [...main.matchAll(/<h[23](?:\s[^>]*)?>/g)].map((m) => m[0].match(/\sid="([^"]+)"/)?.[1]);
    if (ids.includes(undefined)) bad.push(`${relative(DIST, file)}: heading without an id`);
    const dupes = ids.filter((id, i) => id && ids.indexOf(id) !== i);
    if (dupes.length) bad.push(`${relative(DIST, file)}: repeated heading ids ${dupes.join(', ')}`);
    const body = html.indexOf('class="shell art-body');
    if (body !== -1 && /<h2[\s>]/.test(html.slice(body)) && !html.includes('data-h-link')) {
      bad.push(`${relative(DIST, file)}: article headings without a section link`);
    }
  }
  assert.deepEqual(bad, []);
});

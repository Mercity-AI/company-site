/**
 * Nothing loads from Webflow's CDN any more: every image Webflow hosted for
 * us was moved to R2 (blog-cdn.mercity.ai) on 2026-12-20. If an import brings
 * a Webflow URL back, run `pnpm mirror:webflow`.
 *
 * The source check always runs; the built-site check runs after `pnpm build`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const DIST = join(ROOT, 'dist');
const WEBFLOW = /(?:[a-z0-9-]+\.)?webflow\.com\/|[a-z0-9-]+\.website-files\.com\//i;
const TEXT = /\.(?:md|mdx|astro|ts|js|mjs|json|html|css|xml|txt|svg)$/;

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return files(p);
    return TEXT.test(name) ? [p] : [];
  });
}

function offenders(paths) {
  return paths
    .filter((p) => WEBFLOW.test(readFileSync(p, 'utf8')))
    .map((p) => relative(ROOT, p));
}

test('no source file points at Webflow', () => {
  const dirs = ['content', 'research', 'src', 'public'].map((d) => join(ROOT, d)).filter(existsSync);
  assert.deepEqual(offenders(dirs.flatMap(files)), []);
});

test('no built page loads anything from Webflow', { skip: !existsSync(join(DIST, 'index.html')) && 'run pnpm build first' }, () => {
  assert.deepEqual(offenders(files(DIST)), []);
});

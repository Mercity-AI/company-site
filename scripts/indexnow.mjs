#!/usr/bin/env node
/**
 * Tell IndexNow (Bing, Yandex, Seznam and others; ChatGPT search and Copilot
 * read Bing's index) which URLs changed. Run after a deploy:
 *
 *   pnpm build && <deploy> && pnpm indexnow            # every URL in the sitemap
 *   pnpm indexnow /blog-post/some-post/ /research/     # just these paths
 *
 * The key is public by design: search engines check it by fetching
 * https://www.mercity.ai/<key>.txt, which ships from public/. Only run this
 * once the new build is live, or engines fetch the old pages.
 */
import { readFile } from 'node:fs/promises';

const HOST = 'www.mercity.ai';
const KEY = '735e9887d546c45ccd82e64567b109c7';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function urls() {
  const paths = process.argv.slice(2);
  if (paths.length) return paths.map((p) => new URL(p, `https://${HOST}`).toString());
  const xml = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const urlList = await urls();
if (!urlList.length) {
  console.error('No URLs to submit. Build first, or pass paths.');
  process.exit(1);
}
const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URL(s)`);
if (!res.ok && res.status !== 202) process.exit(1);

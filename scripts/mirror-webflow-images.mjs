/**
 * Move every image that still loads from Webflow's CDN onto our R2 bucket.
 *
 *   pnpm mirror:webflow            upload and rewrite
 *   pnpm mirror:webflow --dry-run  list what would change
 *
 * Scans content/ and research/ for Webflow URLs, in the frontmatter (the
 * `image:` cover) and in the body. For each one:
 *
 *   - if the post already holds that Webflow asset on R2 (same 24-hex asset
 *     id; the body images were mirrored earlier), the URL points at that copy;
 *   - otherwise the file is downloaded, run through the same PNG-to-JPG step
 *     as `pnpm upload:images`, and put at blog/<slug>/<id>_<name>.jpg, the key
 *     shape the other covers use.
 *
 * Only the URL text changes in each file; the frontmatter is not re-serialised.
 * Exits 1 if any Webflow URL is left. `tests/assets.test.mjs` keeps it that way.
 */
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import dotenv from 'dotenv';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { maybeOptimizeJpeg } from './image-optimizer.js';

dotenv.config();

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIRS = ['content', 'research'];
const WEBFLOW_URL =
  /https:\/\/(?:uploads-ssl\.webflow\.com|global-uploads\.webflow\.com|cdn\.prod\.website-files\.com|assets-global\.website-files\.com|assets\.website-files\.com)\/[^\s"'()<>]+/g;
const dryRun = process.argv.includes('--dry-run');

const env = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET_NAME', 'R2_PUBLIC_URL'];
const missing = env.filter((k) => !process.env[k]);
if (missing.length && !dryRun) {
  console.error(`Missing in .env: ${missing.join(', ')}`);
  process.exit(1);
}
const CDN = (process.env.R2_PUBLIC_URL || 'https://blog-cdn.mercity.ai').replace(/\/+$/, '');
const s3 = dryRun
  ? null
  : new S3Client({
      region: 'auto',
      endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
      },
    });

// Same rules as sanitizeFilename() in upload-images-to-r2.js, so keys match.
function sanitize(name) {
  const dot = name.lastIndexOf('.');
  const ext = dot > 0 ? name.slice(dot) : '';
  const base = (ext ? name.slice(0, dot) : name)
    .replace(/\s+/g, '-')
    .replace(/%/g, '-')
    .replace(/[/\\]/g, '-')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
  return (base || 'file') + ext;
}

function nameFromUrl(url) {
  const last = new URL(url).pathname.split('/').pop() || 'image';
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
}

const keyUrl = (key) => `${CDN}/${key.split('/').map(encodeURIComponent).join('/')}`;

// The query string skips any 404 that Cloudflare cached for the key before upload.
async function isLive(url) {
  const res = await fetch(`${url}?check=${Date.now()}`, { method: 'HEAD' });
  return res.ok && /^image\//.test(res.headers.get('content-type') || '');
}

const files = DIRS.flatMap((d) =>
  readdirSync(join(ROOT, d))
    .filter((n) => /\.mdx?$/.test(n))
    .map((n) => join(d, n)),
);

let moved = 0;
let reused = 0;
let failed = 0;
for (const rel of files) {
  const path = join(ROOT, rel);
  let text = readFileSync(path, 'utf8');
  const urls = [...new Set(text.match(WEBFLOW_URL) || [])];
  if (!urls.length) continue;

  const slug = text.match(/^slug:\s*['"]?([^'"\r\n]+)/m)?.[1].trim() || rel.replace(/^.*\/|\.mdx?$/g, '');
  console.log(`\n${rel}  (slug ${slug})`);

  for (const url of urls) {
    const name = nameFromUrl(url);
    const id = name.match(/^([0-9a-f]{24})_/)?.[1];
    console.log(`  ${url}`);
    try {
      // The post may already hold this asset on R2, from the body-image mirror.
      const onCdn = id
        ? [...new Set(text.match(new RegExp(`${CDN.replace(/[.]/g, '\\.')}/[^\\s"'()<>]*/${id}_[^\\s"'()<>]+`, 'g')) || [])]
        : [];
      let target = onCdn.length === 1 && (dryRun || (await isLive(onCdn[0]))) ? onCdn[0] : null;

      if (target) {
        console.log(`  -> reuse ${target}`);
        reused++;
      } else if (dryRun) {
        console.log(`  -> would upload blog/${slug}/${sanitize(name).replace(/\.png$/i, '.jpg')}`);
        continue;
      } else {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`download: HTTP ${res.status}`);
        const out = await maybeOptimizeJpeg({
          buffer: Buffer.from(await res.arrayBuffer()),
          contentType: res.headers.get('content-type') || 'application/octet-stream',
          filename: sanitize(name),
          enabled: true,
          quality: 70,
          dryRun: false,
        });
        const key = `blog/${slug}/${sanitize(out.filename)}`;
        await s3.send(
          new PutObjectCommand({
            Bucket: process.env.R2_BUCKET_NAME,
            Key: key,
            Body: out.buffer,
            ContentType: out.contentType || 'application/octet-stream',
          }),
        );
        target = keyUrl(key);
        if (!(await isLive(target))) throw new Error(`uploaded, but ${target} does not serve an image`);
        console.log(`  -> uploaded ${target} (${out.buffer.length} bytes)`);
        moved++;
      }
      text = text.split(url).join(target);
    } catch (err) {
      console.error(`  failed: ${err.message}`);
      failed++;
    }
  }
  if (!dryRun) writeFileSync(path, text);
}

const hasWebflow = new RegExp(WEBFLOW_URL.source);
const left = files.filter((rel) => hasWebflow.test(readFileSync(join(ROOT, rel), 'utf8')));
console.log(
  dryRun
    ? '\nDry run: nothing uploaded or written.'
    : `\n${moved} uploaded to R2, ${reused} pointed at an existing R2 copy, ${failed} failed.`,
);
if (left.length) {
  console.log(`Webflow URLs still in: ${left.join(', ')}`);
  if (!dryRun) process.exitCode = 1;
}

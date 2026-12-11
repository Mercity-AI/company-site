import { readdir, rename, rm } from 'node:fs/promises';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeHighlight from 'rehype-highlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeScrollableTables from './src/utils/rehype-scrollable-tables.mjs';
import rehypeSiteLinks from './src/utils/rehype-site-links.mjs';
import rehypeDemoteHeadings from './src/utils/rehype-demote-headings.mjs';

function normalizeAllowedHostsBoolean(allowedHosts) {
  return Array.isArray(allowedHosts) && allowedHosts.length === 1 && allowedHosts[0] === true
    ? true
    : allowedHosts;
}

const forceAllowAllHostsPlugin = {
  name: 'force-allow-all-hosts',
  configResolved(resolvedConfig) {
    resolvedConfig.server.allowedHosts = normalizeAllowedHostsBoolean(resolvedConfig.server.allowedHosts);
    resolvedConfig.preview.allowedHosts = normalizeAllowedHostsBoolean(resolvedConfig.preview.allowedHosts);
  },
};

// <lastmod> for the sitemap: each post's and log's updatedAt (else
// publishedAt), read from the frontmatter, and the newest of those for the
// listings and the home page. Other pages carry no date rather than a guess.
const SITE = 'https://www.mercity.ai';
function frontmatterDates(dir, prefix) {
  const out = new Map();
  for (const name of readdirSync(new URL(dir, import.meta.url))) {
    if (!/\.mdx?$/.test(name)) continue;
    const text = readFileSync(new URL(dir + name, import.meta.url), 'utf8');
    const head = text.split(/^---\s*$/m)[1] ?? '';
    const field = (key) => head.match(new RegExp(`^${key}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1]?.trim();
    const slug = field('slug') ?? name.replace(/\.mdx?$/, '');
    const date = field('updatedAt') ?? field('publishedAt');
    if (date && !Number.isNaN(Date.parse(date))) out.set(`${SITE}${prefix}${slug}/`, new Date(date));
  }
  return out;
}
const postDates = frontmatterDates('./content/', '/blog-post/');
const researchDates = frontmatterDates('./research/', '/research/');
const newest = (dates) => new Date(Math.max(...[...dates.values()].map(Number)));
const lastmodByUrl = new Map([
  ...postDates,
  ...researchDates,
  [`${SITE}/blog/`, newest(postDates)],
  [`${SITE}/research/`, newest(researchDates)],
  [`${SITE}/`, newest(new Map([...postDates, ...researchDates]))],
]);

// @astrojs/sitemap always writes sitemap-index.xml pointing at
// sitemap-0.xml. The site serves one file at /sitemap.xml instead, so this
// renames the chunk and drops the index. It must come after sitemap() in
// `integrations`: build:done hooks run in that order.
const singleSitemapFile = {
  name: 'single-sitemap-file',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const chunks = (await readdir(dir)).filter((name) => /^sitemap-\d+\.xml$/.test(name));
      if (chunks.length !== 1) {
        throw new Error(`Expected one sitemap chunk, found ${chunks.length}: ${chunks.join(', ')}`);
      }
      await rename(new URL(chunks[0], dir), new URL('sitemap.xml', dir));
      await rm(new URL('sitemap-index.xml', dir));
    },
  },
};

export default defineConfig({
  site: SITE,
  // Every page is a directory (/blog/ -> /blog/index.html) and nginx 301s
  // /blog to /blog/. Internal links carry the slash so no click or crawl
  // pays that hop; tests/links.test.mjs fails a build that links without it.
  trailingSlash: 'always',
  // Astro 7 defaults to JSX whitespace rules, which drop spaces between
  // inline elements; keep the HTML-aware compression the pages were
  // written against.
  compressHTML: true,
  redirects: {
    '/v2': '/',
    // The Webflow-era contact URL; older posts still link to it.
    '/contacts': '/contact/',
    // Earlier drafts of the Simula page; /open-source/simula replaced them.
    '/open-source/simula-v2': '/open-source/simula/',
    '/open-source/simula-v3': '/open-source/simula/',
    '/blog-post/laco-layer-pruning-for-qwen3-8b-our-research-log':
      '/research/laco-layer-pruning-for-qwen3-8b-our-research-log/',
    '/blog-post/lcm-lora-distillation-training-fast-diffusion-models':
      '/research/lcm-lora-distillation-training-fast-diffusion-models/',
    // Slug typo ("imgae") fixed 2026-12-11; Google and old links know the old URL.
    '/blog-post/comparing-diffusion-and-gan-imgae-upscaling-techniques':
      '/blog-post/comparing-diffusion-and-gan-image-upscaling-techniques/',
  },
  // Astro's static preview server reads `server.allowedHosts` (see
  // core/preview/static-preview-server.js), not `vite.server`/`vite.preview`,
  // so tunnelled hosts must be listed here to preview a build over ngrok.
  server: {
    allowedHosts: ['.ngrok-free.app', '.ngrok.app', '.ngrok.io'],
  },
  integrations: [
    mdx(),
    // Plain URL list: the site has no news, image, video or hreflang entries.
    sitemap({
      namespaces: { news: false, xhtml: false, image: false, video: false },
      serialize(item) {
        const lastmod = lastmodByUrl.get(item.url);
        return lastmod ? { ...item, lastmod: lastmod.toISOString() } : item;
      },
    }),
    singleSitemapFile,
  ],
  vite: {
    plugins: [forceAllowAllHostsPlugin],
    server: {
      // host: '0.0.0.0',
      allowedHosts: true,
    },
  },
  // Astro 7 renders Markdown with Sätteri by default; the content relies on
  // remark/rehype plugins (math, highlighting, heading anchors, scrollable
  // tables), so it stays on the unified pipeline. MDX inherits it.
  markdown: {
    // Code blocks are coloured by rehype-highlight with the site palette in
    // v2-article.css. Astro's default Shiki would run first and paint them
    // github-dark, which rehype-highlight then skips.
    syntaxHighlight: false,
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        // Before rehype-slug, so ids follow the final heading levels'
        // text (unchanged) and autolink wraps the demoted headings.
        rehypeDemoteHeadings,
        rehypeSiteLinks,
        rehypeSlug,
        rehypeHighlight,
        rehypeKatex,
        rehypeScrollableTables,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'wrap',
            properties: {
              className: ['anchor'],
            },
          },
        ],
      ],
    }),
  },
});

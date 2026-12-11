/**
 * Heading anchors, applied to the built HTML after `astro build`.
 *
 * It runs on the output rather than in the Markdown pipeline because most
 * legacy posts are raw Webflow HTML, which rehype plugins never see.
 *
 * - Every <h2> and <h3> inside <main> gets an id if it has none, so any
 *   section on any page can be linked to. Ids change nothing visible.
 * - Inside an article body (.art-body), each h2 and h3 also gets a small
 *   link after its text that copies the section's URL (see Article.astro
 *   for the click handler and v2-article.css for the look).
 * - An article body of more than CONTENTS_MIN_WORDS words with at least
 *   three h2s opens with a short contents list.
 *
 * Pages copied from public/ (the design lab, figure embeds) are skipped.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export const CONTENTS_MIN_WORDS = 2000;

const HEADING = /<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/g;

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");

const textOf = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function slugify(text) {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u2010-\u2015]/g, '-')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/[\s-]+/g, '-')
      .slice(0, 80)
      .replace(/-+$/, '') || 'section'
  );
}

/** Where the article body starts and ends in a page, or null on other pages. */
function bodyRange(html) {
  const open = html.search(/<div class="shell art-body[^"]*"[^>]*>/);
  if (open === -1) return null;
  const start = html.indexOf('>', open) + 1;
  const ends = ['<section class="shell faq', '<div class="shell art-tags', '</article>']
    .map((m) => html.indexOf(m, start))
    .filter((i) => i !== -1);
  return { start, end: Math.min(...ends) };
}

export function addHeadingAnchors(html) {
  const mainStart = html.indexOf('<main');
  const mainEnd = html.lastIndexOf('</main>');
  if (mainStart === -1 || mainEnd === -1) return html;

  const used = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const unique = (base) => {
    let id = base;
    for (let n = 1; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  };

  const body = bodyRange(html);
  const contents = [];
  const headingIds = new Set();

  const before = html.slice(0, mainStart);
  const after = html.slice(mainEnd);
  const main = html.slice(mainStart, mainEnd).replace(HEADING, (_whole, level, attrs = '', inner, offset) => {
    let id = attrs.match(/\sid="([^"]*)"/)?.[1];
    if (!id) {
      id = unique(slugify(textOf(inner)));
      attrs = ` id="${id}"${attrs}`;
    } else if (headingIds.has(id)) {
      // Some Webflow posts repeat a heading id; links would only reach the first.
      const next = unique(id);
      attrs = attrs.replace(/\sid="[^"]*"/, ` id="${next}"`);
      id = next;
    }
    headingIds.add(id);
    const at = mainStart + offset;
    if (!body || at < body.start || at >= body.end || inner.includes('class="h-link"')) {
      return `<h${level}${attrs}>${inner}</h${level}>`;
    }
    if (level === '2') contents.push({ id, text: textOf(inner) });
    const link = `<a class="h-link" href="#${id}" aria-label="Copy link to this section" data-h-link>#</a>`;
    return `<h${level}${attrs}>${inner}${link}</h${level}>`;
  });

  let out = before + main + after;

  if (body && contents.length >= 3) {
    const words = textOf(html.slice(body.start, body.end)).split(' ').filter(Boolean).length;
    if (words > CONTENTS_MIN_WORDS) {
      const items = contents.map((c) => `<li><a href="#${c.id}">${escapeHtml(c.text)}</a></li>`).join('');
      const nav = `<nav class="art-toc" aria-label="Contents"><p class="art-toc-h">Contents</p><ol>${items}</ol></nav>`;
      // After the opening paragraph when the body starts with one, so the
      // answer-first opening stays the first thing read; else at the top.
      const open = out.search(/<div class="shell art-body[^"]*"[^>]*>/);
      let insertAt = out.indexOf('>', open) + 1;
      const firstP = out.indexOf('</p>', insertAt);
      const firstH = out.slice(insertAt).search(/<h2[\s>]/);
      if (firstP !== -1 && (firstH === -1 || firstP < insertAt + firstH)) insertAt = firstP + 4;
      out = out.slice(0, insertAt) + nav + out.slice(insertAt);
    }
  }
  return out;
}

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => {
      const p = join(dir, e.name);
      if (e.isDirectory()) return htmlFiles(p);
      return e.name.endsWith('.html') ? [p] : [];
    }),
  );
  return nested.flat();
}

export const headingAnchors = {
  name: 'heading-anchors',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const dist = fileURLToPath(dir);
      const publicDir = fileURLToPath(new URL('../../public/', import.meta.url));
      for (const file of await htmlFiles(dist)) {
        if (existsSync(join(publicDir, relative(dist, file)))) continue;
        const html = await readFile(file, 'utf8');
        const next = addHeadingAnchors(html);
        if (next !== html) await writeFile(file, next);
      }
    },
  },
};

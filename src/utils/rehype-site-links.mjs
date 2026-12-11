// Internal links in posts and logs point at the page itself, not at a
// redirect. Pages live at /path/ with a trailing slash; a link without it
// costs a 301 (and a meta-refresh hop for /contacts). This rewrites any
// link to the site (relative, or absolute on mercity.ai) to the relative
// slash form. Files (a path with an extension) and fragments are left as
// written.
const SITE = /^https?:\/\/(?:www\.)?mercity\.ai(?=\/|$)/i;
const MOVED = { '/contacts/': '/contact/' };

export function normalizeSitePath(href) {
  if (typeof href !== 'string') return href;
  const local = href.replace(SITE, '');
  if (local === '' ) return '/';
  if (!local.startsWith('/') || local.startsWith('//')) return href;
  const cut = local.search(/[?#]/);
  let path = cut === -1 ? local : local.slice(0, cut);
  const rest = cut === -1 ? '' : local.slice(cut);
  if (/\.[a-z0-9]+$/i.test(path)) return local;
  if (!path.endsWith('/')) path += '/';
  return (MOVED[path] ?? path) + rest;
}

export default function rehypeSiteLinks() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === 'element' && node.tagName === 'a' && node.properties?.href) {
        node.properties.href = normalizeSitePath(node.properties.href);
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

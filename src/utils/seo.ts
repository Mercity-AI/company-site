export const SITE_NAME = 'Mercity Research';
export const SITE_DESCRIPTION =
  'Research-grade, reality-ready. Shipping the research to production. Custom training, real optimization, genuine architecture.';
export const SITE_URL = 'https://www.mercity.ai';
export const DEFAULT_OG_IMAGE = '/banner.png';

/* Search results cut titles at about 60 characters, so the brand suffix
   is added only when the whole title still fits. A long post title keeps
   its own words instead of losing them to " | Mercity Research". */
export const TITLE_MAX = 60;

export function fullTitle(title?: string): string {
  if (!title || title === SITE_NAME) {
    return SITE_NAME;
  }
  const withSuffix = `${title} | ${SITE_NAME}`;
  return withSuffix.length <= TITLE_MAX ? withSuffix : title;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export function absoluteImage(path?: string): string {
  if (!path) {
    return absoluteUrl(DEFAULT_OG_IMAGE);
  }
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return absoluteUrl(path);
}

/** Absolute URL on the canonical host, always with a trailing slash. */
export function canonicalUrl(path: string): string {
  const raw = absoluteUrl(path);
  return raw.endsWith('/') ? raw : raw + '/';
}

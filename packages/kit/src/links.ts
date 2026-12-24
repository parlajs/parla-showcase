import { adapters, INDEX_PORT } from './adapters.ts';
import type { AdapterId } from './adapters.ts';
import { pageHref } from './pages.ts';
import type { PageId } from './pages.ts';
import { headerLinks, siteLinks } from './sites.ts';

const where = { dev: import.meta.env.DEV, hostname: location.hostname };

export const homeHref = siteLinks(where).parla;

// In dev, the host this page came from, so the links work from another device too.
const devServer = (port: number): string => `${location.protocol}//${location.hostname}:${port}/`;

/** The index: the folder above a built app's, but another server in dev. */
export const indexHref = import.meta.env.DEV ? devServer(INDEX_PORT) : '../';

/** The header's links, drawn by each app. */
export const header = headerLinks({
  ...where,
  site: 'showcase',
  section: 'showcase',
  own: indexHref,
});

/** The language the header's menu shows: the showcase's are all TypeScript. */
export const language = header.languages.find(({ current }) => current);

/** A page in another adapter's app. */
export const adapterHref = (id: AdapterId, page: PageId): string =>
  (import.meta.env.DEV ? devServer(adapters[id].port) : `../${id}/`) + pageHref(page);

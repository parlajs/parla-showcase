import { parla } from '@parlajs/compiler/vite';
import { adapterIds, adapters, INDEX_PORT } from '@showcase/kit/adapters.ts';
import type { AdapterId } from '@showcase/kit/adapters.ts';
import { pageHref, pageIds } from '@showcase/kit/pages.ts';
import { headerLinks, siteLinks } from '@showcase/kit/sites.ts';
import type { HeaderLinks } from '@showcase/kit/sites.ts';
import { publicDir, themeScript } from '@showcase/kit/vite.ts';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

import shell from '../../packages/kit/locales/en/shell.json' with { type: 'json' };

import { cards } from './src/cards.ts';

const anchors = (links: HeaderLinks['sections']): string =>
  links
    .map(
      ({ label, href, current }) =>
        `<a href="${href}"${current ? ' aria-current="true"' : ''} data-label="${label}">${label}</a>`,
    )
    .join('');

/** The header's language menu, as each app draws it. */
const languageMenu = (links: HeaderLinks['languages']): string => {
  const language = links.find(({ current }) => current)?.label ?? '';
  const items = links
    .map(
      ({ label, href, current }) =>
        `<li><a href="${href}"${current ? ' aria-current="true"' : ''} data-language="${label.toLowerCase()}">${label}</a></li>`,
    )
    .join('');
  return `<div class="site-language"><button type="button" popovertarget="site-language" aria-label="Programming language: ${language}" data-language="${language.toLowerCase()}"><span>${language}</span></button><ul id="site-language" popover="auto">${items}</ul></div>`;
};

/** Fills the page with the adapters and their pages: folders beside it once built, each on its own server in dev. */
function adapterLinks(): Plugin {
  let dev = false;
  // The host the page was asked on, so a phone on the network follows the links too.
  let hostname = 'localhost';
  const href = (id: AdapterId): string =>
    dev ? `http://${hostname}:${adapters[id].port}/` : `./${id}/`;
  const header = (): HeaderLinks =>
    headerLinks({ site: 'showcase', section: 'showcase', own: './', dev, hostname });
  const radios = (): string =>
    adapterIds
      .map(
        (id) =>
          `<label data-framework="${id}"><input type="radio" name="framework" value="${href(id)}"${id === 'react' ? ' checked' : ''} />${adapters[id].name}</label>`,
      )
      .join('');
  const links = (): string =>
    pageIds
      .map(
        (page) =>
          `<li><a class="feature-card" href="${href('react')}${pageHref(page)}"><span class="feature-card-head" data-page="${page}"><b>${shell.nav[page]}</b></span><span class="feature-card-body">${cards[page]}</span></a></li>`,
      )
      .join('');
  return {
    name: 'showcase:adapter-links',
    configResolved({ command }): void {
      dev = command === 'serve';
    },
    configureServer(server): void {
      server.middlewares.use((request: { headers: { host?: string } }, _response, next) => {
        ({ hostname } = new URL(`http://${request.headers.host ?? 'localhost'}`));
        next();
      });
    },
    transformIndexHtml: (html) =>
      html
        .replace('<!-- adapters -->', radios)
        .replace('<!-- pages -->', links)
        .replace('%REACT_APP%', () => href('react'))
        .replace('<!-- sections -->', () => anchors(header().sections))
        .replace('<!-- languages -->', () => languageMenu(header().languages))
        .replace('%REPO%', () => header().repo)
        .replaceAll('%DOCS%', () => siteLinks({ dev, hostname }).parla),
  };
}

export default defineConfig({
  base: './',
  publicDir,
  // The other apps build into folders of it.
  build: { outDir: '../../dist', emptyOutDir: false },
  plugins: [parla(), adapterLinks(), themeScript()],
  server: { host: true, port: INDEX_PORT, strictPort: true },
});

import { parla } from '@parlajs/compiler/vite';
import type { Plugin, PluginOption, UserConfig } from 'vite';

import { adapterIds, adapters } from './adapters.ts';
import type { AdapterId } from './adapters.ts';
import { siteLinks } from './sites.ts';

const NAMESPACE_MODULE = /\/src\/parla\/namespaces\/[^/]+\.js$/;
const LOADER = /"(?<locale>[^"]+)": \(\) => import\((?<path>"[^"]+")\)/g;

/** Routes each generated chunk loader through `globalThis.__parlaChunk`, which delays and logs it. */
function chunkLog(): Plugin {
  return {
    name: 'showcase:chunk-log',
    transform(code, id): string | null {
      if (!NAMESPACE_MODULE.test(id.split('?')[0] ?? id)) {
        return null;
      }
      const name = JSON.stringify(/name: "(?<name>[^"]+)"/.exec(code)?.groups?.name);
      return code.replaceAll(
        LOADER,
        `"$<locale>": () => (globalThis.__parlaChunk ?? ((n, l, f) => f()))(${name}, "$<locale>", () => import($<path>))`,
      );
    },
  };
}

/** Shows the stored theme from the first paint, as the docs' inline script does; `theme.ts` takes over. */
export function themeScript(): Plugin {
  const script = `try{const t=localStorage.getItem('starlight-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch{}`;
  return {
    name: 'showcase:theme',
    transformIndexHtml: () => [{ tag: 'script', children: script, injectTo: 'head-prepend' }],
  };
}

/** What a link to the page shows where it is shared: the index's without an `id`. */
export function socialPreview(id?: AdapterId): Plugin {
  // Deployed, as whoever reads the tags cannot reach a dev server.
  const { parla: docs, showcase } = siteLinks({ dev: false });
  const names = (id === undefined ? adapterIds : [id]).map((adapter) => adapters[adapter].name);
  const description = `Parla's typed messages in ${new Intl.ListFormat('en-GB').format(names)}, live in your browser.`;
  const properties = {
    'og:type': 'website',
    'og:site_name': 'Parla showcase',
    'og:title': id === undefined ? 'Parla showcase' : `Parla showcase · ${adapters[id].name}`,
    'og:description': description,
    'og:url': id === undefined ? showcase : `${showcase}${id}/`,
    'og:image': `${docs}socialImage.png`,
    'og:image:alt': 'Parla: type-safe i18n for TypeScript',
  };
  return {
    name: 'showcase:social-preview',
    transformIndexHtml: () =>
      [
        { name: 'description', content: description },
        { name: 'twitter:card', content: 'summary_large_image' },
        ...Object.entries(properties).map(([property, content]) => ({ property, content })),
      ]
        // Not before the charset, which browsers look for in the first 1024 bytes.
        .map((attrs) => ({ tag: 'meta', attrs, injectTo: 'head' as const })),
  };
}

/** Relative to the folder of each Vite config in `apps/`. */
export const publicDir = '../../packages/kit/public';

/** The Vite config of an app in `apps/`. */
export const appConfig = (id: AdapterId, framework: PluginOption): UserConfig => ({
  // Relative, so the build works under any GitHub Pages path; routes live in the hash.
  base: './',
  publicDir,
  build: { outDir: `../../dist/${id}`, emptyOutDir: true },
  plugins: [parla(), chunkLog(), themeScript(), socialPreview(id), framework],
  server: { host: true, port: adapters[id].port, strictPort: true },
});

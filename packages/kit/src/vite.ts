import { parla } from '@parlajs/compiler/vite';
import type { Plugin, PluginOption, UserConfig } from 'vite';

import { adapters } from './adapters.ts';
import type { AdapterId } from './adapters.ts';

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

/** Relative to the folder of each Vite config in `apps/`. */
export const publicDir = '../../packages/kit/public';

/** The Vite config of an app in `apps/`. */
export const appConfig = (id: AdapterId, framework: PluginOption): UserConfig => ({
  // Relative, so the build works under any GitHub Pages path; routes live in the hash.
  base: './',
  publicDir,
  build: { outDir: `../../dist/${id}`, emptyOutDir: true },
  plugins: [parla(), chunkLog(), themeScript(), framework],
  server: { host: true, port: adapters[id].port, strictPort: true },
});

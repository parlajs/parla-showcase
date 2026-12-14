import { defineConfig } from '@parlajs/compiler';
import { icu } from '@parlajs/format-icu';

// The owner fixes the locales: an app may have fewer, not more.
export default defineConfig({
  locales: ['en', 'it', 'de', 'es', 'ar', 'ru', 'ja', 'zh'],
  fallbacks: { es: ['it'] },
  sourceLocale: 'en',
  outDir: 'src/parla',
  namespaces: {
    common: { format: icu, path: 'locales/{locale}/common.json' },
  },
});

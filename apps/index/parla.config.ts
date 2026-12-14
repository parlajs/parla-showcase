import { defineConfig } from '@parlajs/compiler';
import { icu } from '@parlajs/format-icu';
import { mf2 } from '@parlajs/format-mf2';
import { catalog, locales } from '@showcase/kit/parla-config.ts';

/** Only what the hero shows, on core alone. */
export default defineConfig({
  ...locales,
  outDir: 'src/parla',
  namespaces: {
    pluralsIcu: { format: icu, path: catalog('plurals-icu') },
    checkout: { format: mf2, path: catalog('checkout') },
  },
});

import type { Namespace } from '@parlajs/core';
import { createParla } from '@parlajs/vue';
import type { Parla } from '@parlajs/vue';
import { common } from '@showcase/ui/namespaces/common.js';

import { functions, markup } from '../src/parla.ts';
import { catalog } from '../src/parla/catalog.js';

const modules = import.meta.glob<Record<string, Namespace>>('../src/parla/namespaces/*.js', {
  eager: true,
});

/** An instance of a test's own, as the app makes it; `own` gives it a catalog no other shares. */
export const createTestParla = ({ own = false } = {}): Parla =>
  createParla({ catalog: own ? { ...catalog } : catalog, functions, markup });

/** Every namespace loaded: `mount(…, { global: { plugins: [parla] } })`. */
export const parla = createTestParla();
await parla.load([common, ...Object.values(modules).flatMap((mod) => Object.values(mod))]);

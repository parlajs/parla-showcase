import type { Namespace } from '@parlajs/core';
import { createParla, ParlaProvider } from '@parlajs/svelte';
import type { Parla } from '@parlajs/svelte';
import { common } from '@showcase/ui/namespaces/common.js';

import { functions, markup } from '../src/parla.ts';
import { catalog } from '../src/parla/catalog.js';

const modules = import.meta.glob<Record<string, Namespace>>('../src/parla/namespaces/*.js', {
  eager: true,
});

/** An instance of a test's own, as the app makes it; `own` gives it a catalog no other shares. */
export const createTestParla = ({ own = false } = {}): Parla =>
  createParla({ catalog: own ? { ...catalog } : catalog, functions, markup });

const parla = createTestParla();
await parla.load([common, ...Object.values(modules).flatMap((mod) => Object.values(mod))]);

/** `render`'s options for a `<ParlaProvider>` around the component: typed, unlike a generic wrapper. */
export const withParla = (
  instance: Parla = parla,
): { wrapper: typeof ParlaProvider; wrapperProps: { parla: Parla } } => ({
  wrapper: ParlaProvider,
  wrapperProps: { parla: instance },
});

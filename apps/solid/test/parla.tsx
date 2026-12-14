import type { Namespace } from '@parlajs/core';
import { createParla, ParlaProvider } from '@parlajs/solid';
import type { Parla } from '@parlajs/solid';
import { common } from '@showcase/ui/namespaces/common.js';
import type { Element } from 'solid-js';

import { functions, markup } from '../src/parla.jsx';
import { catalog } from '../src/parla/catalog.js';

const modules = import.meta.glob<Record<string, Namespace>>('../src/parla/namespaces/*.js', {
  eager: true,
});

/** An instance of a test's own, as the app makes it; `own` gives it a catalog no other shares. */
export const createTestParla = ({ own = false } = {}): Parla =>
  createParla({ catalog: own ? { ...catalog } : catalog, functions, markup });

const parla = createTestParla();
await parla.load([common, ...Object.values(modules).flatMap((mod) => Object.values(mod))]);

/** Testing Library's `wrapper`: the instance with every namespace loaded. */
export function WithParla(props: { readonly children: Element }): Element {
  return <ParlaProvider parla={parla}>{props.children}</ParlaProvider>;
}

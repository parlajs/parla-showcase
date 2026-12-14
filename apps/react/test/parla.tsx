import type { Namespace } from '@parlajs/core';
import { createParla, ParlaProvider } from '@parlajs/react';
import type { Parla } from '@parlajs/react';
import { common } from '@showcase/ui/namespaces/common.js';
import type { ReactNode } from 'react';

import { functions, markup } from '../src/parla.js';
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
export function WithParla({ children }: { children: ReactNode }): ReactNode {
  return <ParlaProvider parla={parla}>{children}</ParlaProvider>;
}

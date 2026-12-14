import { matchLocale } from '@parlajs/core';
import { createParla } from '@parlajs/svelte';
import { preferredLocales } from '@showcase/kit/locale.ts';
import { relative } from '@showcase/kit/relative.ts';

import { br, code, strong } from './markup.svelte';
import { catalog } from './parla/catalog.js';

// The config's `functions`: `{$days :relative unit=day}`.
export const functions = { relative };

// The config's `markup`: tags a call may leave out.
export const markup = { strong, code, br };

export const parla = createParla({
  catalog,
  locale: matchLocale(catalog, preferredLocales()),
  functions,
  markup,
});

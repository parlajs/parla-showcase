import { createParla, matchLocale } from '@parlajs/svelte';
import type { Rich } from '@parlajs/svelte';
import { preferredLocales } from '@showcase/kit/locale.ts';
import { relative } from '@showcase/kit/relative.ts';

import { br, code, strong } from './markup.svelte';
import { catalog } from './parla/catalog.js';

// The config's `functions`: `{$days :relative unit=day}`.
export const functions = { relative };

// The config's `markup`: tags a call may leave out.
export const markup = {
  strong: (children: Rich): Rich => ({ snippet: strong, children }),
  code: (children: Rich): Rich => ({ snippet: code, children }),
  br: (children: Rich): Rich => ({ snippet: br, children }),
};

export const parla = createParla({
  catalog,
  locale: matchLocale(preferredLocales(), catalog.locales, catalog.sourceLocale),
  functions,
  markup,
});

import { matchLocale } from '@parlajs/core';
import { createParla } from '@parlajs/solid';
import { preferredLocales } from '@showcase/kit/locale.ts';
import { relative } from '@showcase/kit/relative.ts';
import type { Element } from 'solid-js';

import { catalog } from './parla/catalog.js';

// The config's `functions`: `{$days :relative unit=day}`.
export const functions = { relative };

// The config's `markup`: tags a call may leave out.
export const markup = {
  strong: (children: Element): Element => <strong>{children}</strong>,
  code: (children: Element): Element => <code dir="ltr">{children}</code>,
  br: (): Element => <br />,
};

export const parla = createParla({
  catalog,
  locale: matchLocale(catalog, preferredLocales()),
  functions,
  markup,
});

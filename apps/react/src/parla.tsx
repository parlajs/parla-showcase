import { matchLocale } from '@parlajs/core';
import { createParla } from '@parlajs/react';
import { preferredLocales } from '@showcase/kit/locale.ts';
import { relative } from '@showcase/kit/relative.ts';
import type { ReactNode } from 'react';

import { catalog } from './parla/catalog.js';

// The config's `functions`: `{$days :relative unit=day}`.
export const functions = { relative };

// The config's `markup`: tags a call may leave out.
export const markup = {
  strong: (children: ReactNode): ReactNode => <strong>{children}</strong>,
  code: (children: ReactNode): ReactNode => <code dir="ltr">{children}</code>,
  br: (): ReactNode => <br />,
};

export const parla = createParla({
  catalog,
  locale: matchLocale(catalog, preferredLocales()),
  functions,
  markup,
});

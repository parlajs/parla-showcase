import { matchLocale } from '@parlajs/core';
import { createParla } from '@parlajs/vue';
import { preferredLocales } from '@showcase/kit/locale.ts';
import { relative } from '@showcase/kit/relative.ts';
import { h } from 'vue';
import type { VNodeChild } from 'vue';

import { catalog } from './parla/catalog.js';

// The config's `functions`: `{$days :relative unit=day}`.
export const functions = { relative };

// The config's `markup`: tags a call may leave out.
export const markup = {
  strong: (children: VNodeChild): VNodeChild => h('strong', [children]),
  code: (children: VNodeChild): VNodeChild => h('code', { dir: 'ltr' }, [children]),
  br: (): VNodeChild => h('br'),
};

export const parla = createParla({
  catalog,
  locale: matchLocale(catalog, preferredLocales()),
  functions,
  markup,
});

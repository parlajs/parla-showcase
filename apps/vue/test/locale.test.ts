import type { Locale } from '@parlajs/core';
import { common } from '@showcase/ui/namespaces/common.js';
import { LocaleSwitcher } from '@showcase/ui/vue';
import { mount } from '@vue/test-utils';
import { expect, test } from 'vitest';
import { nextTick } from 'vue';

import FallbacksDemo from '../src/pages/fallbacks/Demo.vue';
import { fallbacks } from '../src/parla/namespaces/fallbacks.js';

import { createTestParla } from './parla.ts';

test('picking a locale switches every component, keys missing in it falling back', async () => {
  const own = createTestParla();
  await own.load([common, fallbacks]);
  let switching: Promise<boolean> | undefined;
  const onSelect = (locale: Locale): void => {
    switching = own.switchLocale(locale);
  };
  const switcher = mount(LocaleSwitcher, { props: { onSelect }, global: { plugins: [own] } });
  const demo = mount(FallbacksDemo, { global: { plugins: [own] } });
  expect(demo.text()).toContain('Welcome to the store');

  await switcher.find('#locales button[lang="it"]').trigger('click');
  await switching;
  await nextTick();
  expect(switcher.find('button').attributes('aria-label')).toBe('Italiano, Lingua');
  expect(demo.text()).toContain('Benvenuto nel negozio');

  // Spanish falls back to Italian.
  await switcher.find('#locales button[lang="es"]').trigger('click');
  await switching;
  await nextTick();
  expect(demo.text()).toContain('Te damos la bienvenida a la tienda');
  expect(demo.text()).toContain('Spedizione gratuita sopra i 50 euro');
  expect(demo.findAll('.badge.warn').map((badge) => badge.text())).toEqual([
    'en italiano',
    'en italiano',
    'en italiano',
  ]);
});

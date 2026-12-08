import type { Locale } from '@parlajs/vue';
import { common } from '@showcase/ui/namespaces/common.js';
import { LocaleSwitcher } from '@showcase/ui/vue';
import { expect, test } from 'vitest';

import FallbacksDemo from '../src/pages/fallbacks/Demo.vue';
import { fallbacks } from '../src/parla/namespaces/fallbacks.js';

import { createTestParla, mountWithParla } from './parla.ts';

test('picking a locale switches every component, keys missing in it falling back', async () => {
  const own = createTestParla();
  await own.load([common, fallbacks]);
  let switching: Promise<void> | undefined;
  const onSelect = (locale: Locale): void => {
    switching = own.switchLocale(locale);
  };
  const switcher = mountWithParla(LocaleSwitcher, { parla: own, props: { onSelect } });
  const demo = mountWithParla(FallbacksDemo, { parla: own });
  expect(demo.text()).toContain('Welcome to the store');

  await switcher.find('#locales button[lang="it"]').trigger('click');
  await switching;
  await demo.vm.$nextTick();
  expect(switcher.find('button').attributes('aria-label')).toBe('Italiano, Lingua');
  expect(demo.text()).toContain('Benvenuto nel negozio');

  // Spanish falls back to Italian.
  await switcher.find('#locales button[lang="es"]').trigger('click');
  await switching;
  await demo.vm.$nextTick();
  expect(demo.text()).toContain('Te damos la bienvenida a la tienda');
  expect(demo.text()).toContain('Spedizione gratuita sopra i 50 euro');
  expect(demo.findAll('.badge.warn').map((badge) => badge.text())).toEqual([
    'en italiano',
    'en italiano',
    'en italiano',
  ]);
});

import type { Locale } from '@parlajs/svelte';
import { common } from '@showcase/ui/namespaces/common.js';
import { LocaleSwitcher } from '@showcase/ui/svelte';
import { fireEvent, render, screen } from '@testing-library/svelte';
import { expect, test } from 'vitest';

import FallbacksDemo from '../src/pages/fallbacks/Demo.svelte';
import { fallbacks } from '../src/parla/namespaces/fallbacks.js';

import { createTestParla, withParla } from './parla.ts';

test('picking a locale switches every component, keys missing in it falling back', async () => {
  const own = createTestParla();
  await own.load([common, fallbacks]);
  let switching: Promise<void> | undefined;
  const onselect = (locale: Locale): void => {
    switching = own.switchLocale(locale);
  };
  render(LocaleSwitcher, { onselect }, withParla(own));
  render(FallbacksDemo, {}, withParla(own));
  expect(screen.getByText('Welcome to the store')).toBeTruthy();

  // jsdom keeps the popover closed, so its buttons count as hidden.
  await fireEvent.click(screen.getByRole('button', { name: 'Italiano', hidden: true }));
  await switching;
  expect(await screen.findByRole('button', { name: 'Italiano, Lingua' })).toBeTruthy();
  expect(screen.getByText('Benvenuto nel negozio')).toBeTruthy();

  // Spanish falls back to Italian.
  await fireEvent.click(screen.getByRole('button', { name: 'Español', hidden: true }));
  await switching;
  expect(await screen.findByText('Te damos la bienvenida a la tienda')).toBeTruthy();
  expect(screen.getByText('Spedizione gratuita sopra i 50 euro')).toBeTruthy();
  expect(screen.getAllByText('en italiano')).toHaveLength(3);
});

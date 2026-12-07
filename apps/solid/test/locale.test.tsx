import { ParlaProvider } from '@parlajs/solid';
import type { Locale } from '@parlajs/solid';
import { common } from '@showcase/ui/namespaces/common.js';
import { LocaleSwitcher } from '@showcase/ui/solid';
import { fireEvent, render, screen } from '@solidjs/testing-library';
import { expect, test } from 'vitest';

import { FallbacksDemo } from '../src/pages/fallbacks/Demo.jsx';
import { fallbacks } from '../src/parla/namespaces/fallbacks.js';

import { createTestParla } from './parla.jsx';

test('picking a locale switches every component, keys missing in it falling back', async () => {
  const own = createTestParla();
  await own.load([common, fallbacks]);
  let switching: Promise<void> | undefined;
  const select = (locale: Locale): void => {
    switching = own.switchLocale(locale);
  };
  render(() => (
    <ParlaProvider parla={own}>
      <LocaleSwitcher onSelect={select} />
      <FallbacksDemo />
    </ParlaProvider>
  ));
  expect(screen.getByText('Welcome to the store')).toBeTruthy();

  // jsdom keeps the popover closed, so its buttons count as hidden.
  fireEvent.click(screen.getByRole('button', { name: 'Italiano', hidden: true }));
  await switching;
  expect(await screen.findByRole('button', { name: 'Italiano, Lingua' })).toBeTruthy();
  expect(screen.getByText('Benvenuto nel negozio')).toBeTruthy();

  // Spanish falls back to Italian.
  fireEvent.click(screen.getByRole('button', { name: 'Español', hidden: true }));
  await switching;
  expect(await screen.findByText('Te damos la bienvenida a la tienda')).toBeTruthy();
  expect(screen.getByText('Spedizione gratuita sopra i 50 euro')).toBeTruthy();
  expect(screen.getAllByText('en italiano')).toHaveLength(3);
});

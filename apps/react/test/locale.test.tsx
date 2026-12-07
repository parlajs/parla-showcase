import { ParlaProvider } from '@parlajs/react';
import type { Locale } from '@parlajs/react';
import { common } from '@showcase/ui/namespaces/common.js';
import { LocaleSwitcher } from '@showcase/ui/react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import { FallbacksDemo } from '../src/pages/fallbacks/Demo.js';
import { fallbacks } from '../src/parla/namespaces/fallbacks.js';

import { createTestParla } from './parla.js';

test('picking a locale switches every component, keys missing in it falling back', async () => {
  const own = createTestParla();
  await own.load([common, fallbacks]);
  let switching: Promise<void> | undefined;
  const select = (locale: Locale): void => {
    switching = own.switchLocale(locale);
  };
  render(
    <ParlaProvider parla={own}>
      <LocaleSwitcher onSelect={select} />
      <FallbacksDemo />
    </ParlaProvider>,
  );
  expect(screen.getByText('Welcome to the store')).toBeTruthy();

  // jsdom keeps the popover closed, so its buttons count as hidden.
  fireEvent.click(screen.getByRole('button', { name: 'Italiano', hidden: true }));
  await act(async () => switching);
  expect(screen.getByRole('button', { name: 'Italiano, Lingua' })).toBeTruthy();
  expect(screen.getByText('Benvenuto nel negozio')).toBeTruthy();

  // Spanish falls back to Italian.
  fireEvent.click(screen.getByRole('button', { name: 'Español', hidden: true }));
  await act(async () => switching);
  expect(screen.getByText('Te damos la bienvenida a la tienda')).toBeTruthy();
  expect(screen.getByText('Spedizione gratuita sopra i 50 euro')).toBeTruthy();
  expect(screen.getAllByText('en italiano')).toHaveLength(3);
});

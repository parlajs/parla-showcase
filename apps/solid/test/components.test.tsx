import { fireEvent, render, screen } from '@solidjs/testing-library';
import { expect, test } from 'vitest';

import { ComponentsDemo } from '../src/pages/components/Demo.jsx';

import { WithParla } from './parla.jsx';

test('the cart pluralizes its count and formats the total', async () => {
  render(() => <ComponentsDemo />, { wrapper: WithParla });
  expect(screen.getByText('2 items in your cart')).toBeTruthy();
  expect(screen.getByText('Total: €39.80')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Remove item' }));
  expect(await screen.findByText('1 item in your cart')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Remove item' }));
  expect(await screen.findByText('Your cart is empty')).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Pay now' }).disabled).toBe(true);
});

test('the terms link wraps its translated text', () => {
  render(() => <ComponentsDemo />, { wrapper: WithParla });
  expect(screen.getByRole('link', { name: 'terms of sale' }).getAttribute('href')).toBe(
    '#/components',
  );
});

test('the profile picks the ordinal and the select branch', async () => {
  render(() => <ComponentsDemo />, { wrapper: WithParla });
  fireEvent.click(screen.getByRole('button', { name: 'You finished 3rd this month.' }));
  expect(await screen.findByRole('button', { name: 'You finished 4th this month.' })).toBeTruthy();
  expect(screen.getByText('You are a team member.')).toBeTruthy();
});

import { fireEvent, render, screen } from '@testing-library/svelte';
import { expect, test } from 'vitest';

import Demo from '../src/pages/components/Demo.svelte';

import { withParla } from './parla.ts';

const renderDemo = (): void => {
  render(Demo, {}, withParla());
};

test('the cart pluralizes its count and formats the total', async () => {
  renderDemo();
  expect(screen.getByText('2 items in your cart')).toBeTruthy();
  expect(screen.getByText('Total: €39.80')).toBeTruthy();
  await fireEvent.click(screen.getByRole('button', { name: 'Remove item' }));
  expect(screen.getByText('1 item in your cart')).toBeTruthy();
  await fireEvent.click(screen.getByRole('button', { name: 'Remove item' }));
  expect(screen.getByText('Your cart is empty')).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Pay now' }).disabled).toBe(true);
});

test('the terms link wraps its translated text', () => {
  renderDemo();
  expect(screen.getByRole('link', { name: 'terms of sale' }).getAttribute('href')).toBe(
    '#/components',
  );
});

test('the profile picks the ordinal and the select branch', async () => {
  renderDemo();
  await fireEvent.click(screen.getByRole('button', { name: 'You finished 3rd this month.' }));
  expect(screen.getByRole('button', { name: 'You finished 4th this month.' })).toBeTruthy();
  expect(screen.getByText('You are a team member.')).toBeTruthy();
});

import { fireEvent, render, screen } from '@testing-library/svelte';
import { expect, test, vi } from 'vitest';

import Demo from '../src/pages/lazy/Demo.svelte';
import { account } from '../src/parla/namespaces/account.js';
import { lazy } from '../src/parla/namespaces/lazy.js';

import { createTestParla, withParla } from './parla.ts';
import ParlaBoundary from './ParlaBoundary.svelte';

/** Holds the `account` download until the returned function lets it through. */
function holdAccount(): () => Promise<void> {
  const download = account.load.en;
  let release: (() => void) | undefined;
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });
  vi.spyOn(account.load, 'en').mockImplementation(async () => {
    await released;
    return download();
  });
  return async () => {
    release?.();
    await released;
  };
}

const show = async (): Promise<void> => {
  await fireEvent.click(screen.getByRole('button', { name: 'Show the account panel' }));
};

test('a loaded namespace renders at once', async () => {
  render(Demo, {}, withParla());
  await show();
  expect(screen.getByText('Welcome back, Ada!')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
});

test('<ParlaLoad> shows its pending snippet until the namespace loads', async () => {
  const release = holdAccount();
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  render(Demo, {}, withParla(own));
  await show();
  expect(screen.getByRole('status').textContent).toContain('Suspending in useParla');
  await release();
  expect(await screen.findByText('Welcome back, Ada!')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
});

test('a failed download reaches the nearest <svelte:boundary>', async () => {
  vi.spyOn(account.load, 'en').mockRejectedValue(new Error('offline'));
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  render(Demo, {}, { wrapper: ParlaBoundary, wrapperProps: { parla: own } });
  await show();
  expect(await screen.findByRole('alert')).toHaveProperty('textContent', 'Error: offline');
});

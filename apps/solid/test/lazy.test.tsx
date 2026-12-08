import { ParlaProvider } from '@parlajs/solid';
import { fireEvent, render, screen } from '@solidjs/testing-library';
import { Errored, flush } from 'solid-js';
import { expect, test, vi } from 'vitest';

import { LazyDemo } from '../src/pages/lazy/Demo.jsx';
import { account } from '../src/parla/namespaces/account.js';
import { lazy } from '../src/parla/namespaces/lazy.js';

import { createTestParla, WithParla } from './parla.jsx';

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

// Solid 2 applies an update at the next microtask, unless flushed.
const show = (): void => {
  fireEvent.click(screen.getByRole('button', { name: 'Show the account panel' }));
  flush();
};

test('a loaded namespace renders at once', () => {
  render(() => <LazyDemo />, { wrapper: WithParla });
  show();
  expect(screen.getByText('Welcome back, Ada!')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
});

test('<ParlaLoad> shows its fallback until the namespace loads', async () => {
  const release = holdAccount();
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  render(() => (
    <ParlaProvider parla={own}>
      <LazyDemo />
    </ParlaProvider>
  ));
  show();
  const status = await screen.findByRole('status');
  expect(status.textContent).toContain('Suspending in useParla');
  await release();
  expect(await screen.findByText('Welcome back, Ada!')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
});

test('a failed download reaches <Errored>', async () => {
  vi.spyOn(account.load, 'en').mockRejectedValue(new Error('offline'));
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  render(() => (
    <ParlaProvider parla={own}>
      <Errored fallback={(error) => <p role="alert">{String(error())}</p>}>
        <LazyDemo />
      </Errored>
    </ParlaProvider>
  ));
  show();
  expect(await screen.findByRole('alert')).toHaveProperty('textContent', 'Error: offline');
});

import { ParlaProvider } from '@parlajs/solid';
import { fireEvent, render, screen } from '@solidjs/testing-library';
import { Errored } from 'solid-js';
import { expect, test, vi } from 'vitest';

import { LazyDemo } from '../src/pages/lazy/Demo.jsx';
import { account } from '../src/parla/namespaces/account.js';
import { lazy } from '../src/parla/namespaces/lazy.js';

import { createTestParla, WithParla } from './parla.jsx';

const show = (): void => {
  fireEvent.click(screen.getByRole('button', { name: 'Show the account panel' }));
};

test('a loaded namespace renders at once', async () => {
  render(() => <LazyDemo />, { wrapper: WithParla });
  show();
  expect(await screen.findByText('Welcome back, Ada!')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
});

test('<ParlaLoad> shows its fallback until the namespace loads', async () => {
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

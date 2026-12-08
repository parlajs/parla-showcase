import { ParlaProvider } from '@parlajs/react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Component } from 'react';
import type { ReactNode } from 'react';
import { expect, test, vi } from 'vitest';

import { LazyDemo } from '../src/pages/lazy/Demo.js';
import { account } from '../src/parla/namespaces/account.js';
import { lazy } from '../src/parla/namespaces/lazy.js';

import { createTestParla, WithParla } from './parla.js';

class Boundary extends Component<{ children: ReactNode }, { error?: Error }> {
  override state: { error?: Error } = {};

  static getDerivedStateFromError(error: Error): { error: Error } {
    return { error };
  }

  override render(): ReactNode {
    return this.state.error ? <p role="alert">{this.state.error.message}</p> : this.props.children;
  }
}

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

const show = (): void => {
  fireEvent.click(screen.getByRole('button', { name: 'Show the account panel' }));
};

// A synchronous `act` that suspends stays on its fallback.
const showAndWait = async (): Promise<void> => {
  await act(async () => {
    show();
  });
};

test('a loaded namespace renders at once', () => {
  render(<LazyDemo />, { wrapper: WithParla });
  show();
  expect(screen.getByText('Welcome back, Ada!')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
});

test('<ParlaLoad> shows its fallback until the namespace loads', async () => {
  const release = holdAccount();
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  render(
    <ParlaProvider parla={own}>
      <LazyDemo />
    </ParlaProvider>,
  );
  await showAndWait();
  expect(screen.getByRole('status').textContent).toContain('Suspending in useParla');
  await act(release);
  expect(await screen.findByText('Welcome back, Ada!')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();
});

test('a failed download reaches the error boundary', async () => {
  vi.spyOn(account.load, 'en').mockRejectedValue(new Error('offline'));
  // React logs the error the boundary catches.
  const logged = vi.spyOn(console, 'error').mockImplementation(() => {});
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  render(
    <ParlaProvider parla={own}>
      <Boundary>
        <LazyDemo />
      </Boundary>
    </ParlaProvider>,
  );
  await showAndWait();
  expect(await screen.findByRole('alert')).toHaveProperty('textContent', 'offline');
  expect(logged).toHaveBeenCalledExactlyOnceWith(
    expect.any(String),
    new Error('offline'),
    expect.stringContaining('<Gate>'),
    expect.any(String),
  );
});

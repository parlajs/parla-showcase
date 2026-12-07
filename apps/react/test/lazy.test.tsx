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
});

test('<ParlaLoad> shows its fallback until the namespace loads', async () => {
  const download = account.load.en;
  let arrive: (() => void) | undefined;
  const arrived = new Promise<void>((resolve) => {
    arrive = resolve;
  });
  vi.spyOn(account.load, 'en').mockImplementation(async () => {
    await arrived;
    return download();
  });
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  render(
    <ParlaProvider parla={own}>
      <LazyDemo />
    </ParlaProvider>,
  );
  await showAndWait();
  expect(screen.getByRole('status').textContent).toContain('Suspending in useParla');
  await act(async () => {
    arrive?.();
    await arrived;
  });
  expect(await screen.findByText('Welcome back, Ada!')).toBeTruthy();
});

test('a failed download reaches the error boundary', async () => {
  vi.spyOn(account.load, 'en').mockRejectedValue(new Error('offline'));
  // React logs the error the boundary catches.
  vi.spyOn(console, 'error').mockImplementation(() => {});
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
});

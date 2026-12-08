import { flushPromises, mount } from '@vue/test-utils';
import { expect, test, vi } from 'vitest';

import Demo from '../src/pages/lazy/Demo.vue';
import { account } from '../src/parla/namespaces/account.js';
import { lazy } from '../src/parla/namespaces/lazy.js';

import { createTestParla, parla } from './parla.ts';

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

test('a loaded namespace renders at once', async () => {
  const wrapper = mount(Demo, { global: { plugins: [parla] } });
  await wrapper.find('button').trigger('click');
  expect(wrapper.text()).toContain('Welcome back, Ada!');
  expect(wrapper.find('[role="status"]').exists()).toBe(false);
});

test('<ParlaLoad> shows its fallback until the namespace loads', async () => {
  const release = holdAccount();
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  const wrapper = mount(Demo, { global: { plugins: [own] } });
  await wrapper.find('button').trigger('click');
  expect(wrapper.find('[role="status"]').text()).toContain('Suspending in useParla');
  await release();
  await vi.waitFor(() => {
    expect(wrapper.text()).toContain('Welcome back, Ada!');
  });
  expect(wrapper.find('[role="status"]').exists()).toBe(false);
});

test('a failed download reaches the errorHandler', async () => {
  vi.spyOn(account.load, 'en').mockRejectedValue(new Error('offline'));
  const errorHandler = vi.fn<(error: unknown) => void>();
  const own = createTestParla({ own: true });
  await own.load([lazy]);
  const wrapper = mount(Demo, { global: { plugins: [own], config: { errorHandler } } });
  await wrapper.find('button').trigger('click');
  await flushPromises();
  expect(errorHandler).toHaveBeenCalledWith(
    new Error('offline'),
    expect.anything(),
    expect.anything(),
  );
});

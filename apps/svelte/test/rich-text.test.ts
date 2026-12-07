import { render, screen } from '@testing-library/svelte';
import { expect, test } from 'vitest';

import Demo from '../src/pages/rich-text/Demo.svelte';

import { withParla } from './parla.ts';

const renderDemo = (): HTMLElement => render(Demo, {}, withParla()).container;

test('markup from createParla renders without a callback', () => {
  const container = renderDemo();
  expect(container.querySelector('strong')?.textContent).toBe('Ada');
  expect(container.querySelectorAll('br')).toHaveLength(2);
});

test("a call's callbacks wrap their tags, nested ones too", () => {
  const container = renderDemo();
  expect(screen.getByRole('link', { name: 'terms of use' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'privacy policy' })).toBeTruthy();
  const changelog = screen.getByRole('link', { name: 'Read the full changelog' });
  expect(changelog.querySelector('strong')?.textContent).toBe('full');
  expect(container.querySelector('.badge')?.textContent).toBe('Pro');
  expect([...container.querySelectorAll('kbd')].map((kbd) => kbd.textContent)).toEqual([
    'Ctrl',
    'K',
  ]);
});

import { render, screen } from '@solidjs/testing-library';
import { expect, test } from 'vitest';

import { RichTextDemo } from '../src/pages/rich-text/Demo.jsx';

import { WithParla } from './parla.jsx';

test('markup from createParla renders without a callback', () => {
  const { container } = render(() => <RichTextDemo />, { wrapper: WithParla });
  expect(container.querySelector('strong')?.textContent).toBe('Ada');
  expect(container.querySelectorAll('br')).toHaveLength(2);
});

test("a call's callbacks wrap their tags, nested ones too", () => {
  const { container } = render(() => <RichTextDemo />, { wrapper: WithParla });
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

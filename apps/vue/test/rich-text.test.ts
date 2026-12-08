import { mount } from '@vue/test-utils';
import { expect, test } from 'vitest';

import Demo from '../src/pages/rich-text/Demo.vue';

import { parla } from './parla.ts';

test('markup from createParla renders without a callback', () => {
  const wrapper = mount(Demo, { global: { plugins: [parla] } });
  expect(wrapper.find('strong').text()).toBe('Ada');
  expect(wrapper.findAll('br')).toHaveLength(2);
});

test("a call's callbacks wrap their tags, nested ones too", () => {
  const wrapper = mount(Demo, { global: { plugins: [parla] } });
  expect(wrapper.findAll('a').map((link) => link.text())).toEqual([
    'terms of use',
    'privacy policy',
    'Read the full changelog',
  ]);
  expect(wrapper.find('a strong').text()).toBe('full');
  expect(wrapper.find('.badge').text()).toBe('Pro');
  expect(wrapper.findAll('kbd').map((kbd) => kbd.text())).toEqual(['Ctrl', 'K']);
});

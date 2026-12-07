import { expect, test } from 'vitest';

import Demo from '../src/pages/rich-text/Demo.vue';

import { mountWithParla } from './parla.ts';

test('markup from createParla renders without a callback', () => {
  const wrapper = mountWithParla(Demo);
  expect(wrapper.find('strong').text()).toBe('Ada');
  expect(wrapper.findAll('br')).toHaveLength(2);
});

test("a call's callbacks wrap their tags, nested ones too", () => {
  const wrapper = mountWithParla(Demo);
  expect(wrapper.findAll('a').map((link) => link.text())).toEqual([
    'terms of use',
    'privacy policy',
    'Read the full changelog',
  ]);
  expect(wrapper.find('a strong').text()).toBe('full');
  expect(wrapper.find('.badge').text()).toBe('Pro');
  expect(wrapper.findAll('kbd').map((kbd) => kbd.text())).toEqual(['Ctrl', 'K']);
});

import { mount } from '@vue/test-utils';
import { expect, test } from 'vitest';

import Demo from '../src/pages/components/Demo.vue';

import { parla } from './parla.ts';

test('the cart pluralizes its count and formats the total', async () => {
  const wrapper = mount(Demo, { global: { plugins: [parla] } });
  const items = (): string => wrapper.find('.output').text();
  const remove = wrapper.find('button[aria-label="Remove item"]');
  expect(items()).toBe('2 items in your cart');
  expect(wrapper.text()).toContain('Total: €39.80');
  await remove.trigger('click');
  expect(items()).toBe('1 item in your cart');
  await remove.trigger('click');
  expect(items()).toBe('Your cart is empty');
  expect(wrapper.find('button.primary').attributes('disabled')).toBeDefined();
});

test('the terms link wraps its translated text', () => {
  const link = mount(Demo, { global: { plugins: [parla] } }).find('a');
  expect(link.text()).toBe('terms of sale');
  expect(link.attributes('href')).toBe('#/components');
});

test('the profile picks the ordinal and the select branch', async () => {
  const wrapper = mount(Demo, { global: { plugins: [parla] } });
  const rank = wrapper.find('button.link');
  expect(rank.text()).toBe('You finished 3rd this month.');
  await rank.trigger('click');
  expect(rank.text()).toBe('You finished 4th this month.');
  expect(wrapper.text()).toContain('You are a team member.');
});

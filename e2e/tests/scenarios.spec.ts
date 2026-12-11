import type { Locator } from '@playwright/test';
import { adapterIds, adapters } from '@showcase/kit/adapters.ts';

import { expect, switchLocale, test } from './fixtures.ts';

for (const adapter of adapterIds) {
  test.describe(adapters[adapter].name, () => {
    test('plurals follow the count and the place', async ({ demo, open }) => {
      await open(adapter, 'plurals');
      // ICU and MF2 one under the other: each text is said twice.
      const said = (text: string): Locator => demo.getByText(text, { exact: true });
      await expect(said('3 files')).toHaveCount(2);
      await expect(said('2nd place')).toHaveCount(2);
      const count = demo.getByRole('spinbutton', { name: 'count' }).first();
      const place = demo.getByRole('spinbutton', { name: 'place' }).first();
      await count.fill('1');
      await expect(said('1 file')).toHaveCount(2);
      await count.fill('0');
      await expect(said('No files')).toHaveCount(2);
      await place.fill('23');
      await expect(said('23rd place')).toHaveCount(2);
    });

    test('select picks the branch', async ({ demo, open }) => {
      await open(adapter, 'select');
      await expect(demo.getByText('Paid with the card ending in 4242')).toBeVisible();
      await demo.getByRole('textbox', { name: 'last4' }).fill('1881');
      await expect(demo.getByText('Paid with the card ending in 1881')).toBeVisible();
      await demo.getByRole('combobox', { name: 'method' }).selectOption('transfer');
      await demo.getByRole('textbox', { name: 'reference' }).fill('INV-7');
      await expect(demo.getByText('Paid by bank transfer, reference INV-7')).toBeVisible();
      await demo.getByRole('combobox', { name: 'method' }).selectOption('cash');
      await expect(demo.getByText('Pay in cash on delivery')).toBeVisible();
      const role = demo.getByRole('combobox', { name: 'role' });
      await role.fill('admin');
      await expect(demo.getByText('You can manage the team')).toBeVisible();
      await role.fill('guest');
      await expect(demo.getByText('You have read-only access')).toBeVisible();
    });

    test('numbers follow the input and the locale', async ({ demo, open, page }) => {
      await open(adapter, 'formatting');
      await demo.getByRole('spinbutton', { name: 'amount' }).fill('1000');
      await demo.getByRole('combobox', { name: 'currency' }).selectOption('USD');
      await expect(demo.getByText('$1,000.00')).toBeVisible();
      await switchLocale(page, 'de');
      await expect(demo.getByText('1.000,00 $')).toBeVisible();
    });

    test('rich text renders its tags', async ({ demo, open }) => {
      await open(adapter, 'richText');
      await expect(demo.locator('strong', { hasText: 'Ada' })).toBeVisible();
      await expect(demo.locator('br')).toHaveCount(2);
      await expect(demo.getByRole('link', { name: 'terms of use' })).toBeVisible();
      await expect(demo.getByRole('link', { name: 'Read the full changelog' })).toBeVisible();
      await expect(demo.locator('.badge', { hasText: 'Pro' })).toBeVisible();
      await expect(demo.locator('kbd')).toHaveText(['Ctrl', 'K']);
    });

    test('a lazy namespace loads when its panel opens', async ({ demo, open }) => {
      await open(adapter, 'lazy');
      const toggle = demo.getByRole('button', { name: 'Show the account panel' });
      await toggle.click();
      await expect(demo.getByRole('heading', { name: 'Account' })).toBeVisible();
      await expect(demo.getByText('You have 2 new notifications')).toBeVisible();
      await demo.getByRole('button', { name: 'Hide the account panel' }).click();
      await expect(demo.getByRole('heading', { name: 'Account' })).toBeHidden();
    });

    test('a partial locale falls back key by key', async ({ demo, open, page }) => {
      await open(adapter, 'fallbacks');
      const badges = demo.locator('.badge');
      await expect(badges).toHaveText(Array.from({ length: 5 }, () => 'translated'));
      await switchLocale(page, 'de');
      await expect(badges).toHaveText([
        'übersetzt',
        'übersetzt',
        'aus Englisch',
        'aus Englisch',
        'aus Englisch',
      ]);
      await expect(demo.getByText('Free shipping on orders over 50 euros')).toBeVisible();
      await switchLocale(page, 'es');
      await expect(badges.filter({ hasText: 'en italiano' })).toHaveCount(3);
      await expect(demo.getByText('Spedizione gratuita sopra i 50 euro')).toBeVisible();
    });

    test('components read their own namespaces', async ({ demo, open }) => {
      await open(adapter, 'components');
      await expect(demo.getByText('2 items in your cart')).toBeVisible();
      await demo.getByRole('button', { name: 'Add item' }).click();
      await expect(demo.getByText('3 items in your cart')).toBeVisible();
      await expect(demo.getByText('Total: €59.70')).toBeVisible();
      const remove = demo.getByRole('button', { name: 'Remove item' });
      await remove.click();
      await remove.click();
      await expect(demo.getByText('1 item in your cart')).toBeVisible();
      await remove.click();
      await expect(demo.getByText('Your cart is empty')).toBeVisible();
      await expect(demo.getByRole('button', { name: 'Pay now' })).toBeDisabled();
      await demo.getByRole('button', { name: 'You finished 3rd this month.' }).click();
      await expect(
        demo.getByRole('button', { name: 'You finished 4th this month.' }),
      ).toBeVisible();
    });

    test('a shared package’s namespace pages through', async ({ demo, open }) => {
      await open(adapter, 'sharedPackage');
      const previous = demo.getByRole('button', { name: 'Previous' });
      await expect(previous).toBeDisabled();
      await demo.getByRole('button', { name: 'Next' }).click();
      await expect(demo.locator('.bubble')).toHaveText('Page 2 of 12');
      await expect(previous).toBeEnabled();
    });
  });
}

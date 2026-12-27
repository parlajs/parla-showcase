import type { Locator } from '@playwright/test';
import { adapterIds } from '@showcase/kit/adapters.ts';
import { pageIds } from '@showcase/kit/pages.ts';

import shell from '../../packages/kit/locales/en/shell.json' with { type: 'json' };

import { expect, test } from './fixtures.ts';

test('the index links every page, in the adapter picked', async ({ page }) => {
  await page.goto('./');
  const links = page.locator('#pages a');
  await expect(links).toHaveCount(pageIds.length);
  await page.getByRole('radio', { name: 'Vue' }).check();
  await links.filter({ hasText: shell.nav.select }).click();
  await expect(page).toHaveURL(/\/vue\/#\/select$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(shell.pages.select.title);
});

test('a hash route at the root opens in the React app', async ({ page }) => {
  await page.goto('./#/select');
  await expect(page).toHaveURL(/\/react\/#\/select$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(shell.pages.select.title);
});

for (const folder of ['', ...adapterIds.map((id) => `${id}/`)]) {
  test(`a link to ./${folder} has a social preview`, async ({ page }) => {
    await page.goto(`./${folder}`);
    const meta = (property: string): Locator => page.locator(`meta[property="og:${property}"]`);
    await expect(meta('title')).toHaveAttribute('content', await page.title());
    await expect(meta('url')).toHaveAttribute(
      'content',
      `https://parlajs.github.io/parla-showcase/${folder}`,
    );
    await expect(meta('image')).toHaveAttribute(
      'content',
      'https://parlajs.github.io/parla/socialImage.png',
    );
  });
}

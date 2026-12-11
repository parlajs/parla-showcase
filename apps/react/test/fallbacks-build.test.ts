// @vitest-environment node
import { execFileSync } from 'node:child_process';

import { FALLBACKS_BUILD } from '@showcase/kit/catalogs.ts';
import { expect, test } from 'vitest';

test('the fallbacks page shows the warning parla really prints', () => {
  const output = execFileSync('node_modules/.bin/parla', ['check'], { encoding: 'utf8' });
  const warning = output.split('\n').find((line) => line.includes('fallbacks ›'));
  // The page leaves out the catalog's path.
  expect(warning?.replace(/ \([^)]*\)$/, '')).toBe(FALLBACKS_BUILD);
});

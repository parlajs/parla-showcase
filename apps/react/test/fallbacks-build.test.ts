// @vitest-environment node
import { execFileSync } from 'node:child_process';

import { FALLBACKS_BUILD, FALLBACKS_GAPS } from '@showcase/kit/catalogs.ts';
import { expect, test } from 'vitest';

// The page leaves out the catalog's path.
const fallbacksWarnings = (args: ReadonlyArray<string>): ReadonlyArray<string> =>
  execFileSync('node_modules/.bin/parla', args, { encoding: 'utf8' })
    .split('\n')
    .filter((line) => line.includes('fallbacks ›'))
    .map((line) => line.replace(/ \([^)]*\)$/, ''));

test('the fallbacks page shows the warning parla really prints', () => {
  expect(fallbacksWarnings(['check'])).toEqual([FALLBACKS_BUILD]);
});

test('the fallbacks page shows the warnings parla check --gaps really prints', () => {
  expect(fallbacksWarnings(['check', '--gaps'])).toEqual([FALLBACKS_BUILD, FALLBACKS_GAPS]);
});

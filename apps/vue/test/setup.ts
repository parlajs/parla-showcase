import { enableAutoUnmount } from '@vue/test-utils';
import { afterEach } from 'vitest';

// A tree left mounted would still react to the next test's mocks.
enableAutoUnmount(afterEach);

import { cleanup } from '@solidjs/testing-library';
import { afterEach } from 'vitest';

// Testing Library cleans up by itself only with Vitest's globals.
afterEach(cleanup);

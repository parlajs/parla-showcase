import { createParla, ParlaProvider } from '@parlajs/vue';
import type { Namespace, Parla } from '@parlajs/vue';
import { common } from '@showcase/ui/namespaces/common.js';
import { mount } from '@vue/test-utils';
import type { GlobalMountOptions, VueWrapper } from '@vue/test-utils';
import { h } from 'vue';
import type { Component } from 'vue';

import { functions, markup } from '../src/parla.ts';
import { catalog } from '../src/parla/catalog.js';

const modules = import.meta.glob<Record<string, Namespace>>('../src/parla/namespaces/*.js', {
  eager: true,
});

/** An instance of a test's own, as the app makes it; `own` gives it a catalog no other shares. */
export const createTestParla = ({ own = false } = {}): Parla =>
  createParla({ catalog: own ? { ...catalog } : catalog, functions, markup });

const parla = createTestParla();
await parla.load([common, ...Object.values(modules).flatMap((mod) => Object.values(mod))]);

interface Options {
  readonly props?: Record<string, unknown>;
  readonly global?: GlobalMountOptions;
  /** A test's own instance. */
  readonly parla?: Parla;
}

/** Mounts `component` in a `<ParlaProvider>`. */
export const mountWithParla = (component: Component, options: Options = {}): VueWrapper =>
  mount(ParlaProvider, {
    props: { parla: options.parla ?? parla },
    slots: { default: () => h(component, options.props) },
    global: options.global,
  });

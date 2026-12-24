<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { adapterIds, adapters } from '@showcase/kit/adapters.ts';
import { lab } from '@showcase/kit/lab.ts';
import { adapterHref, header, homeHref, indexHref, language } from '@showcase/kit/links.ts';
import { switchLocale } from '@showcase/kit/locale.ts';
import { pageHref, pageIds } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import { setTheme, theme, themes } from '@showcase/kit/theme.ts';
import { common } from '@showcase/ui/namespaces/common.js';
import { Footer, LocaleSwitcher } from '@showcase/ui/vue';
import { computed, watchEffect } from 'vue';

import { fromStore } from './fromStore.ts';
import LabBar from './lab/LabBar.vue';
import { parla } from './parla.ts';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.ts';

const { name } = adapters.vue;
const { BASE_URL } = import.meta.env;

const state = fromStore(lab);
const themeChoice = fromStore(theme);
const route = fromStore(router);
const { t } = useParla([shell, common]);
const labels = computed<Record<PageId, string>>(() => ({
  home: t.shell.nav.home(),
  plurals: t.shell.nav.plurals(),
  select: t.shell.nav.select(),
  formatting: t.shell.nav.formatting(),
  richText: t.shell.nav.richText(),
  lazy: t.shell.nav.lazy(),
  fallbacks: t.shell.nav.fallbacks(),
  components: t.shell.nav.components(),
  sharedPackage: t.shell.nav.sharedPackage(),
  typeErrors: t.shell.nav.typeErrors(),
}));

watchEffect(() => {
  const { id } = route.value;
  const title = `${t.common.app.title()} · ${name}`;
  document.title = id === 'home' ? title : `${labels.value[id]} · ${title}`;
});
</script>

<template>
  <div class="app">
    <header class="site-bar">
      <a class="logo" :href="homeHref">
        <img class="on-light" :src="`${BASE_URL}logo.svg`" alt="Parla" width="362" height="126" />
        <img
          class="on-dark"
          :src="`${BASE_URL}logo-dark.svg`"
          alt="Parla"
          width="362"
          height="126" />
      </a>
      <nav class="site-links" aria-label="Parla">
        <a
          v-for="{ label, href, current } in header.sections"
          :key="label"
          :href="href"
          :aria-current="current ? 'true' : undefined"
          :data-label="label"
          >{{ label }}</a
        >
      </nav>
      <div class="site-language">
        <button
          type="button"
          popovertarget="site-language"
          :aria-label="`Programming language: ${language?.label}`"
          :data-language="language?.label.toLowerCase()">
          <span>{{ language?.label }}</span>
        </button>
        <ul id="site-language" popover="auto">
          <li v-for="{ label, href, current } in header.languages" :key="label">
            <a
              :href="href"
              :aria-current="current ? 'true' : undefined"
              :data-language="label.toLowerCase()"
              >{{ label }}</a
            >
          </li>
        </ul>
      </div>
      <a class="site-github" :href="header.repo" aria-label="GitHub"></a>
      <span class="theme-select">
        <select
          aria-label="Theme"
          :value="themeChoice"
          @change="setTheme(($event.target as HTMLSelectElement).value)">
          <option v-for="[value, label] in themes" :key="value" :value="value">{{ label }}</option>
        </select>
      </span>
    </header>
    <LabBar>
      <div class="picker adapters">
        <button
          type="button"
          popovertarget="adapters"
          :aria-label="`${name}, ${t.shell.adapters()}`">
          {{ name }}
        </button>
        <ul id="adapters" popover="auto">
          <li v-for="adapter in adapterIds" :key="adapter">
            <a
              :href="adapterHref(adapter, route.id)"
              :data-framework="adapter"
              :aria-current="adapter === 'vue' ? 'page' : undefined">
              {{ adapters[adapter].name }}
            </a>
          </li>
          <li>
            <a :href="indexHref">{{ t.shell.index() }}</a>
          </li>
        </ul>
      </div>
      <LocaleSwitcher
        :pending="state.switching"
        @select="(locale) => void switchLocale(parla, locale)" />
    </LabBar>
    <div class="layout">
      <nav class="nav" :aria-label="t.shell.nav.label()">
        <ul>
          <li v-for="id in pageIds" :key="id">
            <a
              :href="pageHref(id)"
              :data-page="id"
              :aria-current="id === route.id ? 'page' : undefined"
              :aria-busy="id === route.pending">
              {{ labels[id] }}
              <span
                v-if="id === route.pending"
                class="spinner"
                role="status"
                :aria-label="t.common.loading()"></span>
            </a>
          </li>
        </ul>
      </nav>
      <main class="main" :aria-busy="route.pending !== null">
        <component :is="route.page.default" :key="route.id" />
      </main>
    </div>
    <Footer />
  </div>
</template>

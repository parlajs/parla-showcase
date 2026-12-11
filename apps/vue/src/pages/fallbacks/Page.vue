<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { FALLBACKS_BUILD, FALLBACKS_GAPS, FALLBACKS_NOTE } from '@showcase/kit/catalogs.ts';
import { catalogSources, fileSource } from '@showcase/kit/sources.ts';
import { computed } from 'vue';

import { shell } from '../../parla/namespaces/shell.js';
import Scenario from '../../Scenario.vue';

import Demo from './Demo.vue';

const { locale } = useLocale();
const { t } = useParla([shell]);
const sources = computed(() => [
  fileSource('Demo.vue', async () => import('./Demo.vue?raw')),
  ...catalogSources('fallbacks', locale.value === 'en' ? 'de' : locale.value),
]);
</script>

<template>
  <Scenario
    :title="t.shell.pages.fallbacks.title()"
    :intro="t.shell.pages.fallbacks.intro()"
    :sources>
    <Demo />
    <pre
      class="terminal"
      dir="ltr"
      translate="no"><span class="prompt">{{ FALLBACKS_NOTE }}{{ '\n' }}$ parla build</span>{{ '\n' }}{{ FALLBACKS_BUILD }}{{ '\n' }}<span class="prompt">$ parla check --gaps</span>{{ `\n${FALLBACKS_BUILD}\n${FALLBACKS_GAPS}` }}</pre>
  </Scenario>
</template>

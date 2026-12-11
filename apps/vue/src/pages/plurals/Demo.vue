<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { computed, ref } from 'vue';

import { pluralsIcu } from '../../parla/namespaces/pluralsIcu.js';
import { pluralsMf2 } from '../../parla/namespaces/pluralsMf2.js';

import Categories from './Categories.vue';

const { locale } = useLocale();
const count = ref(3);
const place = ref(2);
const cardinal = computed(() => new Intl.PluralRules(locale.value));
const ordinal = computed(() => new Intl.PluralRules(locale.value, { type: 'ordinal' }));
const { t } = useParla([pluralsIcu, pluralsMf2]);
</script>

<template>
  <div class="controls" dir="ltr">
    <label class="slider">
      <code>count</code>
      <input v-model.number="count" type="range" min="0" max="30" />
      <code>{{ count }}</code>
    </label>
    <label class="slider">
      <code>place</code>
      <input v-model.number="place" type="range" min="1" max="30" />
      <code>{{ place }}</code>
    </label>
  </div>
  <table class="compare">
    <thead>
      <tr>
        <th></th>
        <th>ICU</th>
        <th>MF2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th><code>files</code> <Categories :rules="cardinal" :value="count" /></th>
        <td><span class="bubble">{{ t.pluralsIcu.files({ count }) }}</span></td>
        <td><span class="bubble">{{ t.pluralsMf2.files({ count }) }}</span></td>
      </tr>
      <tr>
        <th><code>place</code> <Categories :rules="ordinal" :value="place" /></th>
        <td><span class="bubble">{{ t.pluralsIcu.place({ place }) }}</span></td>
        <td><span class="bubble">{{ t.pluralsMf2.place({ place }) }}</span></td>
      </tr>
    </tbody>
  </table>
</template>

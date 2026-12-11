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

/** A number field's value, never below its `min`. */
function valueOf(event: Event, min: number): number {
  return Math.max(min, (event.target as HTMLInputElement).valueAsNumber || 0);
}
</script>

<template>
  <ul class="values">
    <li>
      <code class="expr"
        >{{ 't.pluralsIcu.files({ count: '
        }}<input
          type="number"
          min="0"
          aria-label="count"
          :value="count"
          @input="count = valueOf($event, 0)" />{{ ' })' }}</code
      >
      <span class="bubble">{{ t.pluralsIcu.files({ count }) }}</span>
      <Categories :rules="cardinal" :value="count" />
    </li>
    <li>
      <code class="expr"
        >{{ 't.pluralsMf2.files({ count: '
        }}<input
          type="number"
          min="0"
          aria-label="count"
          :value="count"
          @input="count = valueOf($event, 0)" />{{ ' })' }}</code
      >
      <span class="bubble">{{ t.pluralsMf2.files({ count }) }}</span>
      <Categories :rules="cardinal" :value="count" />
    </li>
    <li>
      <code class="expr"
        >{{ 't.pluralsIcu.place({ place: '
        }}<input
          type="number"
          min="1"
          aria-label="place"
          :value="place"
          @input="place = valueOf($event, 1)" />{{ ' })' }}</code
      >
      <span class="bubble">{{ t.pluralsIcu.place({ place }) }}</span>
      <Categories :rules="ordinal" :value="place" />
    </li>
    <li>
      <code class="expr"
        >{{ 't.pluralsMf2.place({ place: '
        }}<input
          type="number"
          min="1"
          aria-label="place"
          :value="place"
          @input="place = valueOf($event, 1)" />{{ ' })' }}</code
      >
      <span class="bubble">{{ t.pluralsMf2.place({ place }) }}</span>
      <Categories :rules="ordinal" :value="place" />
    </li>
  </ul>
</template>

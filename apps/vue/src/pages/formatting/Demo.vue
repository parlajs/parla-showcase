<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue';

import { formatting } from '../../parla/namespaces/formatting.js';

const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

const { locale } = useLocale();
const amount = ref(1234.5);
const currency = ref('EUR');
const days = ref(1);
const now = shallowRef(new Date());
const currencies = computed(() => new Intl.DisplayNames([locale.value], { type: 'currency' }));

let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date();
  }, 1000);
});
onUnmounted(() => {
  clearInterval(timer);
});

const { t } = useParla([formatting]);
</script>

<template>
  <div class="controls">
    <label>
      {{ t.formatting.input.amount() }}
      <input
        type="number"
        step="0.01"
        :value="amount"
        @input="amount = Number(($event.target as HTMLInputElement).value)" />
    </label>
    <label>
      {{ t.formatting.input.currency() }}
      <select v-model="currency">
        <option v-for="code in CURRENCIES" :key="code" :value="code">
          {{ currencies.of(code) }}
        </option>
      </select>
    </label>
    <label class="slider">
      {{ t.formatting.input.days() }}
      <input v-model.number="days" type="range" min="-7" max="14" />
      <code dir="ltr">{{ days }}</code>
    </label>
  </div>
  <ul class="values">
    <li>
      <code class="expr">t.formatting.price({ amount, currency })</code>
      <span class="bubble">{{ t.formatting.price({ amount, currency }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.distance({ km: 42.195 })</code>
      <span class="bubble">{{ t.formatting.distance({ km: 42.195 }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.speed({ kmh: 129.7 })</code>
      <span class="bubble">{{ t.formatting.speed({ kmh: 129.7 }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.share({ ratio: 0.2563 })</code>
      <span class="bubble">{{ t.formatting.share({ ratio: 0.2563 }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.views({ views: 1_284_000 })</code>
      <span class="bubble">{{ t.formatting.views({ views: 1_284_000 }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.date({ when: now })</code>
      <span class="bubble">{{ t.formatting.date({ when: now }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.time({ when: now })</code>
      <span class="bubble">{{ t.formatting.time({ when: now }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.datetime({ when: now })</code>
      <span class="bubble">{{ t.formatting.datetime({ when: now }) }}</span>
    </li>
    <li>
      <code class="expr">t.formatting.relative({ days })</code>
      <span class="bubble">{{ t.formatting.relative({ days }) }}</span>
    </li>
  </ul>
</template>

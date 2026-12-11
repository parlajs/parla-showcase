<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { onMounted, onUnmounted, ref, shallowRef } from 'vue';

import { formatting } from '../../parla/namespaces/formatting.js';

const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

const amount = ref(1234.5);
const currency = ref('EUR');
const days = ref(1);
const now = shallowRef(new Date());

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
  <ul class="values">
    <li>
      <code class="expr"
        >{{ 't.formatting.price({ amount: '
        }}<input
          type="number"
          step="0.01"
          aria-label="amount"
          :value="amount"
          @input="amount = ($event.target as HTMLInputElement).valueAsNumber || 0" />{{
          ', currency: '
        }}<span class="quoted"
          ><select v-model="currency" aria-label="currency">
            <option v-for="code in CURRENCIES" :key="code">{{ code }}</option>
          </select></span
        >{{ ' })' }}</code
      >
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
      <code class="expr"
        >{{ 't.formatting.relative({ days: '
        }}<input
          type="number"
          min="-7"
          max="14"
          aria-label="days"
          :value="days"
          @input="days = ($event.target as HTMLInputElement).valueAsNumber || 0" />{{ ' })' }}</code
      >
      <span class="bubble">{{ t.formatting.relative({ days }) }}</span>
    </li>
  </ul>
</template>

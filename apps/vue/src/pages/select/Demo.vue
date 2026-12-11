<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import type { Translations } from '@parlajs/vue';
import { ref } from 'vue';

import { select } from '../../parla/namespaces/select.js';

const METHODS = ['card', 'transfer', 'cash'] as const;
const ROLES = ['admin', 'member'] as const;

type Method = (typeof METHODS)[number];

/** Each key takes only its own params. */
function payment(
  t: Translations<typeof select>,
  { method, last4, reference }: { method: Method; last4: string; reference: string },
): string {
  if (method === 'card') {
    return t.select.payment({ method, last4 });
  }
  if (method === 'transfer') {
    return t.select.payment({ method, reference });
  }
  return t.select.payment({ method });
}

const method = ref<Method>('card');
const last4 = ref('4242');
const reference = ref('INV-2048');
const role = ref('member');
const { t } = useParla([select]);
</script>

<template>
  <ul class="values">
    <li>
      <code class="expr">
        {{ 't.select.payment({ method: ' }}
        <span class="quoted">
          <select v-model="method" aria-label="method">
            <option v-for="option in METHODS" :key="option">{{ option }}</option>
          </select>
        </span>
        <template v-if="method === 'card'"
          >{{ ', last4: ' }}<span class="quoted"><input v-model="last4" aria-label="last4" /></span
        ></template>
        <template v-else-if="method === 'transfer'"
          >{{ ', reference: '
          }}<span class="quoted"><input v-model="reference" aria-label="reference" /></span
        ></template>
        {{ ' })' }}
      </code>
      <span class="bubble">{{ payment(t, { method, last4, reference }) }}</span>
    </li>
    <li>
      <code class="expr">
        <span class="tok-comment">{{ "// 'admin', 'member', or any other string" }}</span>
        {{ 't.select.role({ role: ' }}
        <span class="quoted"><input v-model="role" aria-label="role" list="roles" /></span>
        {{ ' })' }}
        <datalist id="roles">
          <option v-for="option in ROLES" :key="option" :value="option" />
        </datalist>
      </code>
      <span class="bubble">{{ t.select.role({ role }) }}</span>
    </li>
  </ul>
</template>

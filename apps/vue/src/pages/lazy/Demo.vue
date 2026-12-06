<script setup lang="ts">
import { ParlaLoad, useParla } from '@parlajs/vue';
import { Rich } from '@showcase/ui/vue';
import { ref } from 'vue';

import Loading from '../../lab/Loading.vue';
import { account } from '../../parla/namespaces/account.js';
import { lazy } from '../../parla/namespaces/lazy.js';

import Account from './Account.vue';

const open = ref(false);
// `lazy` was loaded by the route loader in `routes.ts`, so `useParla` finds it.
const { t } = useParla([lazy]);
</script>

<template>
  <p><Rich :value="t.lazy.loaded()" /></p>
  <button type="button" :aria-expanded="open" @click="open = !open">
    {{ open ? t.lazy.hide() : t.lazy.show() }}
  </button>
  <ParlaLoad v-if="open" :namespaces="[account]">
    <Account />
    <template #fallback>
      <Loading>{{ t.lazy.suspending() }}</Loading>
    </template>
  </ParlaLoad>
  <p class="muted">{{ t.lazy.cached() }}</p>
</template>

<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { common } from '@showcase/ui/namespaces/common.js';
import { Pagination } from '@showcase/ui/vue';
import { ref } from 'vue';

const TOTAL = 12;

const page = ref(1);
// The package's own namespace object, used here as the app's own.
const { t } = useParla([common]);
</script>

<template>
  <Pagination v-model:page="page" :total="TOTAL" />
  <pre class="call">t.common.pager.status({{ `{ page: ${page}, total: ${TOTAL} }` }})</pre>
  <p class="output bubble">{{ t.common.pager.status({ page, total: TOTAL }) }}</p>
</template>

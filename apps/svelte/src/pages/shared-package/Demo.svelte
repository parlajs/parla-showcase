<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { common } from '@showcase/ui/namespaces/common.js';
  import { Pagination } from '@showcase/ui/svelte';

  const TOTAL = 12;

  // The package's own namespace object, used here as the app's own.
  const { t } = useParla([common]);
  let page = $state(1);
</script>

<Pagination bind:page total={TOTAL} />
<pre class="call">t.common.pager.status({`{ page: ${page}, total: ${TOTAL} }`})</pre>
<p class="output bubble">{t.common.pager.status({ page, total: TOTAL })}</p>

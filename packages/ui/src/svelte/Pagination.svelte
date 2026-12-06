<script lang="ts">
  import { useParla } from '@parlajs/svelte';

  import { common } from '../parla/namespaces/common.js';

  interface Props {
    page: number;
    total: number;
  }

  let { page = $bindable(), total }: Props = $props();
  const { t } = await useParla([common]);
  const status = $derived(t.common.pager.status({ page, total }));
</script>

<nav class="pagination" aria-label={status}>
  <button type="button" disabled={page <= 1} onclick={() => (page -= 1)}>
    {t.common.pager.previous()}
  </button>
  <span>{status}</span>
  <button type="button" disabled={page >= total} onclick={() => (page += 1)}>
    {t.common.pager.next()}
  </button>
</nav>

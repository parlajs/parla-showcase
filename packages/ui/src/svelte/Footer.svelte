<script lang="ts">
  import { Rich, useParla } from '@parlajs/svelte';
  import type { Snippet } from 'svelte';

  import { PARLA_URL, YEAR } from '../footer.ts';
  import { common } from '../parla/namespaces/common.js';

  const { t } = useParla([common]);
</script>

{#snippet link(children: Snippet)}<a href={PARLA_URL}>{@render children()}</a>{/snippet}

<footer class="footer">
  <Rich value={t.common.footer({ year: YEAR, link })} />
  <small>{t.common.translations()}</small>
</footer>

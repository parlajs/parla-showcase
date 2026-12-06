<script lang="ts">
  import { ParlaLoad, useParla } from '@parlajs/svelte';
  import { Rich } from '@showcase/ui/svelte';

  import Loading from '../../lab/Loading.svelte';
  import { account } from '../../parla/namespaces/account.js';
  import { lazy } from '../../parla/namespaces/lazy.js';

  import Account from './Account.svelte';

  // `lazy` was loaded by the route loader in `routes.ts`, so `useParla` finds it.
  const { t } = useParla([lazy]);
  let open = $state(false);
</script>

<p><Rich value={t.lazy.loaded()} /></p>
<button type="button" aria-expanded={open} onclick={() => (open = !open)}>
  {open ? t.lazy.hide() : t.lazy.show()}
</button>
{#if open}
  <ParlaLoad namespaces={[account]}>
    <Account />
    {#snippet pending()}<Loading>{t.lazy.suspending()}</Loading>{/snippet}
  </ParlaLoad>
{/if}
<p class="muted">{t.lazy.cached()}</p>

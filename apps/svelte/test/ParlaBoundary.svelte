<script lang="ts">
  import { ParlaProvider } from '@parlajs/svelte';
  import type { Parla } from '@parlajs/svelte';
  import type { Snippet } from 'svelte';

  /** `<ParlaProvider>` with a `<svelte:boundary>` inside, for a test that expects an error. */
  const { parla, children }: { parla: Parla; children: Snippet } = $props();
</script>

<ParlaProvider {parla}>
  <svelte:boundary>
    {@render children()}
    {#snippet failed(error)}<p role="alert">{String(error)}</p>{/snippet}
  </svelte:boundary>
</ParlaProvider>

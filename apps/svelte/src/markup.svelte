<script module lang="ts">
  import type { Snippet } from 'svelte';

  export { br, code, strong };
</script>

{#snippet strong(children: Snippet)}<strong>{@render children()}</strong>{/snippet}
{#snippet code(children: Snippet)}<code dir="ltr">{@render children()}</code>{/snippet}
{#snippet br()}<br />{/snippet}

<script lang="ts">
  import { ParlaProvider } from '@parlajs/svelte';

  import App from './App.svelte';
  import { parla } from './parla.ts';
</script>

<ParlaProvider {parla}><App /></ParlaProvider>

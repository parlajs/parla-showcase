<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { FALLBACKS_BUILD, FALLBACKS_GAPS, FALLBACKS_NOTE } from '@showcase/kit/catalogs.ts';
  import { catalogSources, fileSource } from '@showcase/kit/sources.ts';

  import { shell } from '../../parla/namespaces/shell.js';
  import Scenario from '../../Scenario.svelte';

  import Demo from './Demo.svelte';

  const { t } = useParla([shell]);
  const locales = useLocale();
  const sources = $derived([
    fileSource('Demo.svelte', async () => import('./Demo.svelte?raw')),
    ...catalogSources('fallbacks', locales.locale === 'en' ? 'de' : locales.locale),
  ]);
</script>

<Scenario title={t.shell.pages.fallbacks.title()} intro={t.shell.pages.fallbacks.intro()} {sources}>
  <Demo />
  <pre
    class="terminal"
    dir="ltr"
    translate="no"><span class="prompt">{FALLBACKS_NOTE}{'\n'}$ parla build</span>{'\n'}{FALLBACKS_BUILD}{'\n'}<span class="prompt">$ parla check --gaps</span>{`\n${FALLBACKS_BUILD}\n${FALLBACKS_GAPS}`}</pre>
</Scenario>

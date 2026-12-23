<script lang="ts">
  import { Rich, useParla } from '@parlajs/svelte';
  import { adapters } from '@showcase/kit/adapters.ts';
  import { pageHref } from '@showcase/kit/pages.ts';
  import type { PageId } from '@showcase/kit/pages.ts';

  import { shell } from '../../parla/namespaces/shell.js';

  const framework = adapters.svelte.name;

  const { t } = useParla([shell]);
  const cards: Array<[PageId, string, Rich]> = $derived([
    ['plurals', t.shell.pages.plurals.title(), t.shell.pages.plurals.intro()],
    ['select', t.shell.pages.select.title(), t.shell.pages.select.intro()],
    ['formatting', t.shell.pages.formatting.title(), t.shell.pages.formatting.intro()],
    ['richText', t.shell.pages.richText.title(), t.shell.pages.richText.intro({ framework })],
    ['lazy', t.shell.pages.lazy.title(), t.shell.pages.lazy.intro()],
    ['fallbacks', t.shell.pages.fallbacks.title(), t.shell.pages.fallbacks.intro()],
    ['components', t.shell.pages.components.title(), t.shell.pages.components.intro()],
    ['sharedPackage', t.shell.pages.sharedPackage.title(), t.shell.pages.sharedPackage.intro()],
    ['typeErrors', t.shell.pages.typeErrors.title(), t.shell.pages.typeErrors.intro()],
  ]);
</script>

<article class="scenario home">
  <h1>{t.shell.home.title()}</h1>
  <p class="intro">{t.shell.home.intro()}</p>
  <p class="callout"><Rich value={t.shell.home.try()} /></p>
  <h2>{t.shell.home.cards({ count: cards.length })}</h2>
  <ul class="feature-cards">
    {#each cards as [id, title, intro] (id)}
      <li>
        <a class="feature-card" href={pageHref(id)}>
          <span class="feature-card-head" data-page={id}><strong>{title}</strong></span>
          <span class="feature-card-body"><Rich value={intro} /></span>
        </a>
      </li>
    {/each}
  </ul>
</article>

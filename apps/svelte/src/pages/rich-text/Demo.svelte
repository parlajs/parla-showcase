<script lang="ts">
  import { Rich, useParla } from '@parlajs/svelte';
  import type { Snippet } from 'svelte';

  import { richText } from '../../parla/namespaces/richText.js';

  const PARLA = 'https://github.com/parlajs/parla';
  const renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  const { t } = useParla([richText]);
</script>

{#snippet link(children: Snippet)}<a href={PARLA}>{@render children()}</a>{/snippet}
{#snippet badge(children: Snippet)}<span class="badge">{@render children()}</span>{/snippet}
{#snippet kbd(children: Snippet)}<kbd>{@render children()}</kbd>{/snippet}

<ul class="values">
  <!-- `strong`, `br` and `code` come from `createParla({ markup })`. -->
  <li>
    <code class="expr">{"t.richText.welcome({ name: 'Ada' })"}</code>
    <span class="bubble"><Rich value={t.richText.welcome({ name: 'Ada' })} /></span>
  </li>
  <li>
    <code class="expr">{'t.richText.address()'}</code>
    <span class="bubble"><Rich value={t.richText.address()} /></span>
  </li>
  <li>
    <code class="expr">{'t.richText.terms({ terms: link, privacy: link })'}</code>
    <span class="bubble"><Rich value={t.richText.terms({ terms: link, privacy: link })} /></span>
  </li>
  <li>
    <code class="expr">{'t.richText.nested({ link })'}</code>
    <span class="bubble"><Rich value={t.richText.nested({ link })} /></span>
  </li>
  <li>
    <code class="expr">{"t.richText.plan({ plan: 'Pro', date: renewal, badge })"}</code>
    <span class="bubble">
      <Rich value={t.richText.plan({ plan: 'Pro', date: renewal, badge })} />
    </span>
  </li>
  <li>
    <code class="expr">{'t.richText.shortcut({ kbd })'}</code>
    <span class="bubble"><Rich value={t.richText.shortcut({ kbd })} /></span>
  </li>
</ul>

<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import type { Rich as Parts } from '@parlajs/svelte';
  import { Rich } from '@showcase/ui/svelte';

  import { richText } from '../../parla/namespaces/richText.js';

  const PARLA = 'https://github.com/parlajs/parla';
  const renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  const { t } = useParla([richText]);

  // Svelte has no element values: a callback returns its snippet and the children to render in it.
  const toLink = (children: Parts): Parts => ({ snippet: link, children });
  const toBadge = (children: Parts): Parts => ({ snippet: badge, children });
  const toKbd = (children: Parts): Parts => ({ snippet: kbd, children });
</script>

{#snippet link(children: Parts)}<a href={PARLA}><Rich value={children} /></a>{/snippet}
{#snippet badge(children: Parts)}<span class="badge"><Rich value={children} /></span>{/snippet}
{#snippet kbd(children: Parts)}<kbd><Rich value={children} /></kbd>{/snippet}

<ul class="values">
  <!-- `strong`, `br` and `code` come from `createParla({ markup })`. -->
  <li>
    <code class="expr">{"t.richText.welcome({ name: 'Ada' })"}</code>
    <span class="bubble"><Rich value={t.richText.welcome({ name: 'Ada' })} /></span>
  </li>
  <li>
    <code class="expr">{"t.richText.address()"}</code>
    <span class="bubble"><Rich value={t.richText.address()} /></span>
  </li>
  <li>
    <code class="expr">{"t.richText.terms({ terms: toLink, privacy: toLink })"}</code>
    <span class="bubble"><Rich value={t.richText.terms({ terms: toLink, privacy: toLink })} /></span>
  </li>
  <li>
    <code class="expr">{"t.richText.nested({ link: toLink })"}</code>
    <span class="bubble"><Rich value={t.richText.nested({ link: toLink })} /></span>
  </li>
  <li>
    <code class="expr">{"t.richText.plan({ plan: 'Pro', date: renewal, badge: toBadge })"}</code>
    <span class="bubble"><Rich value={t.richText.plan({ plan: 'Pro', date: renewal, badge: toBadge })} /></span>
  </li>
  <li>
    <code class="expr">{"t.richText.shortcut({ kbd: toKbd })"}</code>
    <span class="bubble"><Rich value={t.richText.shortcut({ kbd: toKbd })} /></span>
  </li>
</ul>

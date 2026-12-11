<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';

  import { pluralsIcu } from '../../parla/namespaces/pluralsIcu.js';
  import { pluralsMf2 } from '../../parla/namespaces/pluralsMf2.js';

  const { t } = useParla([pluralsIcu, pluralsMf2]);
  const locales = useLocale();
  let count = $state(3);
  let place = $state(2);
  const cardinal = $derived(new Intl.PluralRules(locales.locale));
  const ordinal = $derived(new Intl.PluralRules(locales.locale, { type: 'ordinal' }));
</script>

<!-- The locale's categories, with the one `value` falls in marked. -->
{#snippet categories(rules: Intl.PluralRules, value: number)}
  <span class="categories" dir="ltr">
    {#each rules.resolvedOptions().pluralCategories as category (category)}
      <span class={['category', { active: category === rules.select(value) }]}>{category}</span>
    {/each}
  </span>
{/snippet}

<div class="controls" dir="ltr">
  <label class="slider">
    <code>count</code>
    <input type="range" min={0} max={30} bind:value={count} />
    <code>{count}</code>
  </label>
  <label class="slider">
    <code>place</code>
    <input type="range" min={1} max={30} bind:value={place} />
    <code>{place}</code>
  </label>
</div>
<table class="compare">
  <thead>
    <tr>
      <th></th>
      <th>ICU</th>
      <th>MF2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th><code>files</code> {@render categories(cardinal, count)}</th>
      <td><span class="bubble">{t.pluralsIcu.files({ count })}</span></td>
      <td><span class="bubble">{t.pluralsMf2.files({ count })}</span></td>
    </tr>
    <tr>
      <th><code>place</code> {@render categories(ordinal, place)}</th>
      <td><span class="bubble">{t.pluralsIcu.place({ place })}</span></td>
      <td><span class="bubble">{t.pluralsMf2.place({ place })}</span></td>
    </tr>
  </tbody>
</table>

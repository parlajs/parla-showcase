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

<!-- A param's field, shared by its ICU and MF2 rows. -->
{#snippet countField()}
  <input
    type="number"
    min={0}
    aria-label="count"
    bind:value={() => count, (value) => (count = Math.max(0, value ?? 0))}
  />
{/snippet}
{#snippet placeField()}
  <input
    type="number"
    min={1}
    aria-label="place"
    bind:value={() => place, (value) => (place = Math.max(1, value ?? 0))}
  />
{/snippet}

<ul class="values">
  <li>
    <code class="expr">{'t.pluralsIcu.files({ count: '}{@render countField()}{' })'}</code>
    <span class="bubble">{t.pluralsIcu.files({ count })}</span>
    {@render categories(cardinal, count)}
  </li>
  <li>
    <code class="expr">{'t.pluralsMf2.files({ count: '}{@render countField()}{' })'}</code>
    <span class="bubble">{t.pluralsMf2.files({ count })}</span>
    {@render categories(cardinal, count)}
  </li>
  <li>
    <code class="expr">{'t.pluralsIcu.place({ place: '}{@render placeField()}{' })'}</code>
    <span class="bubble">{t.pluralsIcu.place({ place })}</span>
    {@render categories(ordinal, place)}
  </li>
  <li>
    <code class="expr">{'t.pluralsMf2.place({ place: '}{@render placeField()}{' })'}</code>
    <span class="bubble">{t.pluralsMf2.place({ place })}</span>
    {@render categories(ordinal, place)}
  </li>
</ul>

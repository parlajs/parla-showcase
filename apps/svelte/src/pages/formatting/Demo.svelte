<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { onMount } from 'svelte';

  import { formatting } from '../../parla/namespaces/formatting.js';

  const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

  const { t } = useParla([formatting]);
  let amount = $state(1234.5);
  let currency = $state('EUR');
  let days = $state(1);
  let now = $state.raw(new Date());

  onMount(() => {
    const id = setInterval(() => {
      now = new Date();
    }, 1000);
    return (): void => {
      clearInterval(id);
    };
  });
</script>

<ul class="values">
  <li>
    <code class="expr"
      >{'t.formatting.price({ amount: '}<input
        type="number"
        step="0.01"
        aria-label="amount"
        bind:value={() => amount, (value) => (amount = value ?? 0)}
      />{', currency: '}<span class="quoted"
        ><select aria-label="currency" bind:value={currency}
          >{#each CURRENCIES as code (code)}<option>{code}</option>{/each}</select
        ></span
      >{' })'}</code
    >
    <span class="bubble">{t.formatting.price({ amount, currency })}</span>
  </li>
  <li>
    <code class="expr">{"t.formatting.distance({ km: 42.195 })"}</code>
    <span class="bubble">{t.formatting.distance({ km: 42.195 })}</span>
  </li>
  <li>
    <code class="expr">{"t.formatting.speed({ kmh: 129.7 })"}</code>
    <span class="bubble">{t.formatting.speed({ kmh: 129.7 })}</span>
  </li>
  <li>
    <code class="expr">{"t.formatting.share({ ratio: 0.2563 })"}</code>
    <span class="bubble">{t.formatting.share({ ratio: 0.2563 })}</span>
  </li>
  <li>
    <code class="expr">{"t.formatting.views({ views: 1_284_000 })"}</code>
    <span class="bubble">{t.formatting.views({ views: 1_284_000 })}</span>
  </li>
  <li>
    <code class="expr">{"t.formatting.date({ when: now })"}</code>
    <span class="bubble">{t.formatting.date({ when: now })}</span>
  </li>
  <li>
    <code class="expr">{"t.formatting.time({ when: now })"}</code>
    <span class="bubble">{t.formatting.time({ when: now })}</span>
  </li>
  <li>
    <code class="expr">{"t.formatting.datetime({ when: now })"}</code>
    <span class="bubble">{t.formatting.datetime({ when: now })}</span>
  </li>
  <li>
    <code class="expr"
      >{'t.formatting.relative({ days: '}<input
        type="number"
        min={-7}
        max={14}
        aria-label="days"
        bind:value={() => days, (value) => (days = value ?? 0)}
      />{' })'}</code
    >
    <span class="bubble">{t.formatting.relative({ days })}</span>
  </li>
</ul>

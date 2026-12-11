<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import type { Translations } from '@parlajs/svelte';

  import { select } from '../../parla/namespaces/select.js';

  const METHODS = ['card', 'transfer', 'cash'] as const;
  const ROLES = ['admin', 'member'] as const;

  type Method = (typeof METHODS)[number];

  /** Each key takes only its own params. */
  function payment(
    t: Translations<typeof select>,
    { method, last4, reference }: { method: Method; last4: string; reference: string },
  ): string {
    if (method === 'card') {
      return t.select.payment({ method, last4 });
    }
    if (method === 'transfer') {
      return t.select.payment({ method, reference });
    }
    return t.select.payment({ method });
  }

  const { t } = useParla([select]);
  let method = $state<Method>('card');
  let last4 = $state('4242');
  let reference = $state('INV-2048');
  let role = $state('member');
</script>

<ul class="values">
  <li>
    <code class="expr"
      >{'t.select.payment({ method: '}<span class="quoted"
        ><select aria-label="method" bind:value={method}
          >{#each METHODS as option (option)}<option>{option}</option>{/each}</select
        ></span
      >{#if method === 'card'}, last4: <span class="quoted"
          ><input aria-label="last4" bind:value={last4} /></span
        >{:else if method === 'transfer'}, reference: <span class="quoted"
          ><input aria-label="reference" bind:value={reference} /></span
        >{/if}{' })'}</code
    >
    <span class="bubble">{payment(t, { method, last4, reference })}</span>
  </li>
  <li>
    <code class="expr">
      <span class="tok-comment">{"// 'admin', 'member', or any other string"}</span>
      {'t.select.role({ role: '}<span class="quoted"
        ><input aria-label="role" list="roles" bind:value={role} /></span
      >{' })'}
      <datalist id="roles">
        {#each ROLES as option (option)}<option value={option}></option>{/each}
      </datalist>
    </code>
    <span class="bubble">{t.select.role({ role })}</span>
  </li>
</ul>

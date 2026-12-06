<script lang="ts">
  import Cart from './Cart.svelte';
  import Profile from './Profile.svelte';
</script>

<!-- The route loader in `routes.ts` loaded both namespaces, so both children's `useParla` find them. -->
<div class="grid">
  <Cart />
  <Profile />
</div>

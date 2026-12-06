<script setup lang="ts">
import Cart from './Cart.vue';
import Profile from './Profile.vue';
</script>

<template>
  <!-- The route loader in `routes.ts` loaded both namespaces, so both children's `useParla` find them. -->
  <div class="grid">
    <Cart />
    <Profile />
  </div>
</template>

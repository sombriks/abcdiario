<script setup></script>
<template>
  <div class="pilula">
    <span>
      <slot />
    </span>
  </div>
</template>
<style scoped>
.pilula {
  padding: 0.4rem 0.9rem 0.4rem 0.9rem;
  box-shadow: var(--shadow-card);
  border: 2px solid var(--fg);
  border-radius: 1.5rem;
  cursor: pointer;
}
</style>

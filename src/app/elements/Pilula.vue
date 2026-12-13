<script setup></script>
<template>
  <button type="button" class="pilula">
    <slot />
  </button>
</template>
<style scoped>
.pilula {
  padding: 0.4rem 0.9rem 0.4rem 0.9rem;
  box-shadow: var(--shadow-card);
  background-color: var(--bg-card);
  border: 2px solid var(--fg);
  color: var(--fg);
  border-radius: 1.5rem;
  cursor: pointer;
  transition:
    background-color 0.4s ease,
    color 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease;
}

@media (prefers-reduced-motion: reduce) {
  .pilula {
    transition-duration: 0.01ms;
  }
}
</style>

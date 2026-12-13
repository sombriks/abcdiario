<script setup>
import { defineProps } from 'vue'

const props = defineProps({ valor: String })
</script>
<template>
  <button type="button">{{ props.valor }}</button>
</template>
<style scoped>
button {
  padding: 1.2rem;
  box-shadow: var(--shadow-card);
  background-color: var(--bg-card);
  border: 2px solid var(--fg);
  color: var(--fg);
  border-radius: 0.5rem;
  cursor: pointer;
  transition:
    background-color 0.4s ease,
    color 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease;
}

@media (prefers-reduced-motion: reduce) {
  button {
    transition-duration: 0.01ms;
  }
}
</style>

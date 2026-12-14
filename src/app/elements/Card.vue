<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  background: {
    type: String,
    default: 'var(--bg-card)',
  },
})
</script>

<template>
  <fieldset :style="{ background: props.background }">
    <legend v-if="!!$slots.title">
      <slot name="title" />
    </legend>
    <slot />
  </fieldset>
</template>

<style scoped>
fieldset {
  min-width: 0;
  margin: 0;
  padding: 1rem;
  color: var(--fg);
  cursor: pointer;
  border: 2px solid var(--fg);
  border-radius: 0.5rem;
  box-shadow: var(--shadow-card);
  transition:
    background-color 0.4s ease,
    color 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease;
}

legend {
  margin-inline: auto;
  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  fieldset {
    transition-duration: 0.01ms;
  }
}
</style>

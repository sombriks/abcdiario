<script setup>
import { computed, defineProps } from 'vue'

const props = defineProps({
  valor: String,
  selecionada: Boolean,
  certa: Boolean,
  errada: Boolean,
})

const letra = computed(() => props.valor?.toUpperCase())

const cor = computed(() => {
  const base = letra.value?.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return `--${base}`
})
</script>
<template>
  <button
    :aria-pressed="props.selecionada"
    :style="`background-color:var(${cor})`"
    type="button"
  >
    {{ letra }}
  </button>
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

button:disabled {
  cursor: default;
  filter: grayscale(1);
  opacity: 0.6;
}

button[aria-pressed='true'] {
  filter: brightness(1.15);
  box-shadow:
    0 0 0.8rem color-mix(in srgb, var(--fg) 60%, white),
    var(--shadow-card);
}

@media (prefers-reduced-motion: reduce) {
  button {
    transition-duration: 0.01ms;
  }
}
</style>

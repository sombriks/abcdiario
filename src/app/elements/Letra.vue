<script setup>
import { computed, defineProps } from 'vue'
import { useSom } from '../composables/useSom.js'

const props = defineProps({
  valor: String,
  selecionada: Boolean,
  certa: Boolean,
  errada: Boolean,
})

const { tocar } = useSom()

const letra = computed(() => props.valor?.toUpperCase())

const cor = computed(() => {
  const base = letra.value?.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return `--${base}`
})

function click() {
  void tocar('letra')
}
</script>
<template>
  <button
    @click="click"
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
  font-size: 1.25rem;
  font-weight: 700;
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
    box-shadow 0.4s ease,
    transform 0.2s ease;
}

button:disabled {
  cursor: default;
  filter: grayscale(1);
  opacity: 0.6;
}

button[aria-pressed='true'] {
  filter: brightness(1.15);
  transform: scale(1.04);
  box-shadow:
    0 0 0 2px var(--bg-card),
    0 0 0 4px var(--fg),
    0 0 0.8rem color-mix(in srgb, var(--fg) 60%, white),
    var(--shadow-card);
}

@media (prefers-reduced-motion: reduce) {
  button {
    transition-duration: 0.01ms;
  }
}
</style>

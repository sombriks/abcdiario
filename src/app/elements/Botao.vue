<script setup>
import { defineProps, toRef } from 'vue'
import { useCategoria } from '../composables/useCategoria.js'
import { useSom } from '../composables/useSom.js'

const props = defineProps({
  categoria: String,
})

const { cor } = useCategoria(toRef(props, 'categoria'))

const { tocar } = useSom()

function click() {
  void tocar('botao')
}
</script>
<template>
  <button :style="`background-color:var(${cor})`" type="button" @click="click">
    <slot />
  </button>
</template>

<style scoped>
button {
  padding: 2rem;
  border: 2px solid var(--fg);
  border-radius: 0.5rem;
  background-color: var(--bg-card);
  box-shadow: var(--shadow-card);
  color: var(--fg);
  cursor: pointer;
  transition:
    background-color 0.4s ease,
    color 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease;
}

button:focus-visible {
  outline: 3px solid #3f4638;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  button {
    transition-duration: 0.01ms;
  }
}
</style>

<script setup>
import { defineProps, toRef } from 'vue'
import Icone from './Icone.vue'
import { useCategoria } from '../composables/useCategoria.js'

const props = defineProps({
  categoria: String,
})

const { cor } = useCategoria(toRef(props, 'categoria'))
</script>
<template>
  <button :style="`background-color:var(${cor})`" class="pilula" type="button">
    <div v-if="!!props.categoria">
      <Icone :categoria="props.categoria" />
    </div>
    <div v-if="$slots.default" class="pilula__conteudo">
      <slot />
    </div>
    <div v-if="$slots.detalhe">
      <slot name="detalhe" />
    </div>
  </button>
</template>
<style scoped>
.pilula {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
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

.pilula > div {
  display: flex;
  justify-content: center;
}

@media (prefers-reduced-motion: reduce) {
  .pilula {
    transition-duration: 0.01ms;
  }
}
</style>

<script setup>
import { computed, defineProps } from 'vue'

const props = defineProps({
  categoria: { type: String, default: 'desconhecido' },
})

const cat = computed(() => {
  switch (props.categoria) {
    case 'palavra': // estrela
      return '\u2606'
    case 'substantivo': // cubo
      return '\u25A3'
    case 'verbo':
      return '\u26A1\uFE0E'
    case 'adjetivo':
      return '\u2740'
    case 'adverbio':
      return '\u2725'
    case 'incomum':
      return '\u25C7'
    case 'tema':
      return '\u{1F3A8}\uFE0E'
    case 'dicionario':
      return '\u{1F4D6}\uFE0E'
    case 'desbloqueio':
      return '\u{1F512}\uFE0E'
    case 'objetivo':
      return '\u25CE'
    case 'derrota':
      return '\u{1F494}\uFE0E'
    case 'vitoria':
      return '\u265B'
    case 'tempo':
      return '\u25F7'
    case 'nenhuma':
      return ''
    default: // desconhecido
      return '?'
  }
})
</script>
<template>
  <button type="button" class="pilula">
    <div>{{ cat }}</div>
    <div>
      <slot />
    </div>
    <div>
      <slot name="detalhe" />
    </div>
  </button>
</template>
<style scoped>
.pilula {
  display: flex;
  justify-content: space-between;
  align-content: center;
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

@media (prefers-reduced-motion: reduce) {
  .pilula {
    transition-duration: 0.01ms;
  }
}
</style>

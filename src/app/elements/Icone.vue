<script setup>
import { computed, defineProps } from 'vue'

const props = defineProps({
  categoria: { type: String, default: 'desconhecida' },
})

const glifo = computed(() => {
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
    case 'conjuncao':
      return '\u22C8'
    case 'pronome':
      return '\u2659'
    case 'preposicao':
      return '\u2312'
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
    case 'som':
      return '\u{1F50A}\uFE0E'
    case 'mute':
      return '\u{1F507}\uFE0E'
    case 'configuracao':
      return '\u2699\uFE0E'
    case 'iniciar':
      return '\u25B7'
    case 'avancar':
      return '\u2192'
    case 'confirmar':
      return '\u2713'
    case 'cancelar':
      return '\u2715'
    case 'voltar':
      return '\u2190'
    case 'recarregar':
      return '\u21BB'
    case 'busca':
      return '\u{1F50D}\uFE0E'
    case 'nenhuma':
      return ''
    default: // desconhecida
      return '?'
  }
})
</script>

<template>
  <span>{{ glifo }}</span>
</template>

<!--<style scoped></style>-->

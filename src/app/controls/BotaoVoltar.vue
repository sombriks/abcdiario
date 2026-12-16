<script setup>
import Botao from '../elements/Botao.vue'
import { useComponente } from '../composables/useComponente.js'
import { computed } from 'vue'
import Icone from '../elements/Icone.vue'

const { composicaoAtual } = useComponente()
const retorno = computed(() =>
  composicaoAtual.value === 'FaseSelecao' ? 'Abertura' : 'FaseSelecao',
)
</script>
<template>
  <Botao categoria="voltar" @click="composicaoAtual = retorno">
    <Icone categoria="voltar" />
  </Botao>
</template>

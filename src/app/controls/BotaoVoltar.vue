<script setup>
import Botao from '../elements/Botao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'
import { computed } from 'vue'

const { composicaoAtual } = useActiveComponent()
const retorno = computed(() =>
  composicaoAtual.value === 'SelecaoDeFase' ? 'Abertura' : 'SelecaoDeFase',
)
</script>
<template>
  <Botao @click="composicaoAtual = retorno">&#x2190;</Botao>
</template>

<script setup>
import Botao from '../elements/Botao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'
import { computed } from 'vue'
import Icone from '../elements/Icone.vue'

const { composicaoAtual } = useActiveComponent()
const retorno = computed(() =>
  composicaoAtual.value === 'FaseSelecao' ? 'Abertura' : 'FaseSelecao',
)
</script>
<template>
  <Botao @click="composicaoAtual = retorno">
    <Icone categoria="voltar" />
  </Botao>
</template>

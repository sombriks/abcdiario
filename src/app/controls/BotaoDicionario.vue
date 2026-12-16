<script setup>
import Botao from '../elements/Botao.vue'
import { useComponente } from '../composables/useComponente.js'
import Icone from '../elements/Icone.vue'

const { composicaoAtual } = useComponente()
</script>
<template>
  <Botao categoria="repetir" @click="composicaoAtual = 'Dicionario'">
    <Icone categoria="dicionario" />
  </Botao>
</template>

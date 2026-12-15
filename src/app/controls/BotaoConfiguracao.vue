<script setup>
import Botao from '../elements/Botao.vue'
import { useComponente } from '../composables/useComponente.js'
import Icone from '../elements/Icone.vue'

const { composicaoAtual } = useComponente()
</script>
<template>
  <Botao @click="composicaoAtual = 'Configuracoes'">
    <Icone categoria="configuracao" />
  </Botao>
</template>

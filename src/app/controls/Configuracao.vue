<script setup>
import Botao from '../elements/Botao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const { composicaoAtual } = useActiveComponent()
</script>
<template>
  <Botao @click="composicaoAtual = 'Configuracoes'">&#x2699;&#xFE0E;</Botao>
</template>

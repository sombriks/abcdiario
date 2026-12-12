<script setup>
import Botao from '../elements/Botao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const { composicaoAtual } = useActiveComponent()
</script>
<template>
  <Botao @click="composicaoAtual = 'ColecaoPalavras'">&#x1F4D6;&#xFE0E;</Botao>
</template>

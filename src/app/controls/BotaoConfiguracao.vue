<script setup>
import Botao from '../elements/Botao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'
import Icone from '../elements/Icone.vue'

const { composicaoAtual } = useActiveComponent()
</script>
<template>
  <Botao @click="composicaoAtual = 'Configuracoes'">
    <Icone categoria="configuracao" />
  </Botao>
</template>

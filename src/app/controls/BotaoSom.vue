<script setup>
import Botao from '../elements/Botao.vue'
import Icone from '../elements/Icone.vue'
import { useSom } from '../composables/useSom.js'

const { ativo } = useSom()
</script>
<template>
  <Botao
    :categoria="ativo ? 'cancelar' : 'desconhecida'"
    @click="ativo = !ativo"
  >
    <Icone v-if="ativo" categoria="som" />
    <Icone v-else categoria="mute" />
  </Botao>
</template>

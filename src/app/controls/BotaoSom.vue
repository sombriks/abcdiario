<script setup>
import { ref } from 'vue'
import Botao from '../elements/Botao.vue'
import Icone from '../elements/Icone.vue'

const ativo = ref(true)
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

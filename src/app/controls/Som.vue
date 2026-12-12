<script setup>
import { ref } from 'vue'
import Botao from '../elements/Botao.vue'

const ativo = ref(true)
</script>
<template>
  <Botao @click="ativo = !ativo">
    <span v-if="ativo">&#x1F50A;&#xFE0E;</span>
    <span v-else>&#x1F507;&#xFE0E;</span>
  </Botao>
</template>

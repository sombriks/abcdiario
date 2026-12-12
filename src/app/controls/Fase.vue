<script setup>
import Card from '../elements/Card.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const { composicaoAtual } = useActiveComponent()
</script>
<template>
  <Card @click="composicaoAtual = 'Jogo'"></Card>
</template>

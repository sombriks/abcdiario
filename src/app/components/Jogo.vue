<script setup>
import ObjetivosDaFase from './ObjetivosDaFase.vue'
import ResultadoDaFase from './ResultadoDaFase.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
</script>

<template>
  <div class="jogo">
    <Card />
    <Card>
      <template #title>
        <Pilula categoria="palavra">0 / 0</Pilula>
      </template>
    </Card>
    <ObjetivosDaFase />
    <ResultadoDaFase />
  </div>
</template>

<style scoped>
.jogo {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
</style>

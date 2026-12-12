<script setup>
import ObjetivosDaFase from './ObjetivosDaFase.vue'
import ResultadoDaFase from './ResultadoDaFase.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
</script>

<template>
  <div>
    <Card />

    <Card>
      <template #title>
        <Pilula>&#x2606; 0 / 0</Pilula>
      </template>
    </Card>
    <ObjetivosDaFase />
    <ResultadoDaFase />
  </div>
</template>

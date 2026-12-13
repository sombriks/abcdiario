<script setup>
import JogoObjetivo from './JogoObjetivo.vue'
import JogoResultado from './JogoResultado.vue'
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
    <JogoObjetivo />
    <JogoResultado />
  </div>
</template>

<style scoped>
.jogo {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
</style>

<script setup>
import CompraDeFase from './CompraDeFase.vue'
import Card from '../elements/Card.vue'
import Fase from '../controls/Fase.vue'
import Pilula from '../elements/Pilula.vue'
</script>

<template>
  <div>
    <Card>
      <template #title>
        <Pilula categoria="palavra">x 0</Pilula>
      </template>
      <div class="grade-fases">
        <Fase />
        <Fase />
        <Fase />
        <Fase />
        <Fase />
        <Fase />
        <Fase />
        <Fase />
        <Fase />
        <Fase />
      </div>
    </Card>
    <CompraDeFase />
  </div>
</template>

<style scoped>
.grade-fases {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
</style>

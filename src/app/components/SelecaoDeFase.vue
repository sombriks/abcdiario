<script setup>
import CompraDeFase from './CompraDeFase.vue'
import Card from '../elements/Card.vue'
import Fase from '../controls/Fase.vue'
</script>

<template>
  <div>
    <Card>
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

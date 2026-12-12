<script setup>
import Card from '../elements/Card.vue'
import Tema from '../controls/Tema.vue'
</script>
<template>
  <div>
    <h1>Configurações</h1>
    <Card>
      <div class="grade-temas">
        <Tema />
        <Tema />
        <Tema />
        <Tema />
      </div>
    </Card>
  </div>
</template>
<style scoped>
.grade-temas {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
</style>

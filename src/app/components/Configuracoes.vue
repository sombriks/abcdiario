<script setup>
import Card from '../elements/Card.vue'
import Tema from '../controls/Tema.vue'
import Pilula from '../elements/Pilula.vue'
</script>
<template>
  <div>
    <Card>
      <template #title>
        <Pilula categoria="tema" />
      </template>
      <div class="grade-temas">
        <Tema :tema="'creamy'" />
        <Tema :tema="'night'" />
        <Tema :tema="'garden'" />
        <Tema :tema="'candy'" />
        <Tema :tema="'lavender'" />
        <Tema :tema="'wine'" />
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

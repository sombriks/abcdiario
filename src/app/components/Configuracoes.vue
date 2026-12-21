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
    <hr />
    <Card>
      <div class="atalho"></div>
    </Card>
    <hr />
    <Card>
      <p>
        <a target="_blank" href="https://github.com/sombriks/abcdiario">
          Ver o código fonte
        </a>
      </p>
    </Card>
  </div>
</template>
<style scoped>
.grade-temas {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
a {
  font-size: 1.5rem;
}
.atalho {
  width: min(80vw, 24rem);
  aspect-ratio: 1;
  margin-inline: auto;
  background-image: url('/atalho.jpg');
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}
</style>
